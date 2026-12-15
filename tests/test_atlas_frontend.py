import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ATLAS_DIR = ROOT / "atlas"
DATA_JS = ROOT / "data" / "atlas_data.js"


class TestAtlasFrontend(unittest.TestCase):
    def test_offline_file_protocol_safety(self) -> None:
        html = (ATLAS_DIR / "index.html").read_text(encoding="utf-8")
        css = (ATLAS_DIR / "styles.css").read_text(encoding="utf-8")
        js = (ATLAS_DIR / "app.js").read_text(encoding="utf-8")

        # Must wire classic offline scripts and local stylesheet
        self.assertIn('<link rel="stylesheet" href="styles.css"', html)
        self.assertIn('<script src="../data/atlas_data.js"></script>', html)
        self.assertIn('<script src="app.js"></script>', html)

        # Must NOT use file://-breaking fetch() or ES module script tags
        self.assertNotIn('type="module"', html)
        self.assertNotIn("type='module'", html)
        self.assertNotRegex(js, r"\bfetch\s*\(")

        # Must NOT depend on external CDN / font / script URLs (allow NCBI/PubMed outbound links only)
        allowed_hosts = ("https://pubmed.ncbi.nlm.nih.gov", "https://www.ncbi.nlm.nih.gov")
        for filename, content in [("index.html", html), ("styles.css", css), ("app.js", js)]:
            urls = re.findall(r"https?://[^\s\"'<>)]+", content)
            for u in urls:
                self.assertTrue(
                    u.startswith(allowed_hosts),
                    f"External non-NCBI URL found in {filename}: {u}",
                )

        # Must include NCBI PubMed disclaimer and policy links in HTML footer
        self.assertIn("https://pubmed.ncbi.nlm.nih.gov/disclaimer/", html)
        self.assertIn("https://www.ncbi.nlm.nih.gov/home/about/policies/", html)

    def test_js_syntax_and_pure_logic_via_node(self) -> None:
        # 1. Syntax check via node --check
        chk = subprocess.run(
            ["node", "--check", str(ATLAS_DIR / "app.js")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(chk.returncode, 0, f"JS syntax error: {chk.stderr}")

        # 2. Pure logic verification against real atlas_data.js
        script = f"""
        global.window = {{}};
        require({str(DATA_JS)!r});
        const atlas = require({str(ATLAS_DIR / "app.js")!r});
        const data = global.window.ATLAS_DATA;
        if (!data || !Array.isArray(data.receptors)) throw new Error("ATLAS_DATA not loaded");

        // Default NK filter returns all NK backbone entries
        const nkOnly = atlas.filterReceptors(data, {{ lineages: ["nk"], system: "all", role: "all", motifId: "all", query: "" }});
        if (nkOnly.length < 20) throw new Error("Expected >=20 NK receptors, got " + nkOnly.length);
        if (!nkOnly.every(r => r.lineage === "nk")) throw new Error("Non-NK leaked into NK filter");

        // Multi-motif filtering: TIGIT carries ITIM + ITT_like; PD-1 carries ITIM + ITSM
        const itimHits = atlas.filterReceptors(data, {{ lineages: ["nk","t","b","myeloid"], system: "all", role: "all", motifId: "ITIM", query: "" }});
        const ittHits = atlas.filterReceptors(data, {{ lineages: ["nk","t","b","myeloid"], system: "all", role: "all", motifId: "ITT_like", query: "" }});
        if (!itimHits.some(r => r.id === "nk_tigit") || !ittHits.some(r => r.id === "nk_tigit")) {{
          throw new Error("Multi-motif receptor nk_tigit missing from ITIM or ITT_like filter");
        }}
        const itsmHits = atlas.filterReceptors(data, {{ lineages: ["nk","t","b","myeloid"], system: "all", role: "all", motifId: "ITSM", query: "" }});
        if (!itsmHits.some(r => r.id === "t_pd1") || !itimHits.some(r => r.id === "t_pd1")) {{
          throw new Error("Multi-motif receptor t_pd1 missing from ITIM or ITSM filter");
        }}

        // Cross-lineage matrix checks: decoupled multi-motif rows + empty pedagogical placeholder
        const matrix = atlas.buildCrossLineageMatrix(data);
        if (matrix.length !== data.motifs.length) throw new Error("Matrix row count mismatch");
        const hemRow = matrix.find(row => row.motif.id === "hemITAM");
        if (!hemRow || hemRow.cells.t.length !== 0 || hemRow.cells.b.length !== 0 || hemRow.cells.nk.length < 2 || hemRow.cells.myeloid.length < 2) {{
          throw new Error("hemITAM cross-lineage matrix cells unexpected");
        }}
        const tigitInItim = matrix.find(row => row.motif.id === "ITIM").cells.nk.some(r => r.id === "nk_tigit");
        const tigitInItt = matrix.find(row => row.motif.id === "ITT_like").cells.nk.some(r => r.id === "nk_tigit");
        if (!tigitInItim || !tigitInItt) throw new Error("Multi-motif receptor nk_tigit missing from dual matrix rows");

        // Empty filter & missing-detail fallback safety
        const empty = atlas.filterReceptors(data, {{ lineages: ["b"], system: "all", role: "all", motifId: "hemITAM", query: "" }});
        if (empty.length !== 0) throw new Error("Expected empty result for B + hemITAM");
        const noMatch = atlas.filterReceptors(data, {{ lineages: ["nk","t","b","myeloid"], system: "all", role: "all", motifId: "all", query: "ZZZ_NOT_A_RECEPTOR_999" }});
        if (noMatch.length !== 0) throw new Error("Expected empty result for nonsense search");

        // Safe HTML rendering for receptor with fallback label ("当前已检索文献未明文详述")
        const nkp46 = data.receptors.find(r => r.id === "nk_nkp46");
        const detailHtml = atlas.renderReceptorDetailHtml(data, nkp46);
        if (detailHtml.includes("undefined") || !detailHtml.includes("当前已检索文献未明文详述") || !detailHtml.includes("https://pubmed.ncbi.nlm.nih.gov/")) {{
          throw new Error("Detail HTML failed fallback/PubMed rendering check");
        }}

        // Pathway View 2 subgraph traversal for BOTH tyrosine and non-tyrosine diagrams
        for (const diagId of ["tyrosine_integration", "non_tyrosine_branches"]) {{
          const diag = data.pathways[diagId];
          const firstNode = diag.nodes[0];
          const sub = atlas.getConnectedSubgraph(diag, firstNode.id);
          if (sub.nodeIds.size < 2 || sub.edgeIds.size < 1) {{
            throw new Error("Connected subgraph too small for " + diagId);
          }}
        }}

        console.log("NODE_FRONTEND_TESTS_OK");
        """
        res = subprocess.run(["node", "-e", script], capture_output=True, text=True, check=False)
        self.assertEqual(res.returncode, 0, f"Node test failed:\nSTDOUT:{res.stdout}\nSTDERR:{res.stderr}")
        self.assertIn("NODE_FRONTEND_TESTS_OK", res.stdout)

    def test_svg_no_overlapping_nodes_and_within_viewbox(self) -> None:
        import json

        js = (ATLAS_DIR / "app.js").read_text(encoding="utf-8")
        data = json.loads((ROOT / "data" / "atlas_data.json").read_text(encoding="utf-8"))

        bw_m = re.search(r"const\s+boxW\s*=\s*(\d+)", js)
        bh_m = re.search(r"const\s+boxH\s*=\s*(\d+)", js)
        vb_m = re.search(r'viewBox="0 0 (\d+) (\d+)"', js)
        self.assertIsNotNone(bw_m)
        self.assertIsNotNone(bh_m)
        self.assertIsNotNone(vb_m)
        box_w, box_h = int(bw_m.group(1)), int(bh_m.group(1))
        vb_w, vb_h = int(vb_m.group(1)), int(vb_m.group(2))

        for diag_id, diag in data["pathways"].items():
            nodes = diag["nodes"]
            for n in nodes:
                self.assertGreaterEqual(n["x"] - box_w / 2, 4, f"{diag_id}:{n['id']} clips left edge")
                self.assertLessEqual(n["x"] + box_w / 2, vb_w - 4, f"{diag_id}:{n['id']} clips right edge")
                self.assertGreaterEqual(n["y"] - box_h / 2, 4, f"{diag_id}:{n['id']} clips top edge")
                self.assertLessEqual(n["y"] + box_h / 2, vb_h - 4, f"{diag_id}:{n['id']} clips bottom edge")
            for i in range(len(nodes)):
                for j in range(i + 1, len(nodes)):
                    a, b = nodes[i], nodes[j]
                    overlap_x = abs(a["x"] - b["x"]) < (box_w + 8)
                    overlap_y = abs(a["y"] - b["y"]) < (box_h + 8)
                    self.assertFalse(
                        overlap_x and overlap_y,
                        f"Overlapping SVG nodes in {diag_id}: {a['id']} ({a['x']},{a['y']}) vs {b['id']} ({b['x']},{b['y']})",
                    )

    def test_empty_lineage_selection_keyboard_and_sticky_header_fixes(self) -> None:
        js = (ATLAS_DIR / "app.js").read_text(encoding="utf-8")
        css = (ATLAS_DIR / "styles.css").read_text(encoding="utf-8")

        # Important 1: empty lineages array [] must return 0 receptors (not all 43)
        script = f"""
        global.window = {{}};
        require({str(DATA_JS)!r});
        const atlas = require({str(ATLAS_DIR / "app.js")!r});
        const data = global.window.ATLAS_DATA;
        const noneSelected = atlas.filterReceptors(data, {{ lineages: [], system: "all", role: "all", motifId: "all", query: "" }});
        if (noneSelected.length !== 0) throw new Error("Empty lineages [] should return 0, got " + noneSelected.length);
        console.log("EMPTY_LINEAGES_OK");
        """
        res = subprocess.run(["node", "-e", script], capture_output=True, text=True, check=False)
        self.assertEqual(res.returncode, 0, f"Empty lineage check failed: {res.stderr}")
        self.assertIn("EMPTY_LINEAGES_OK", res.stdout)

        # Important 2: cross-view motif filter resets conflicting system/role/query
        self.assertIn("resetFilterControlsFromState", js)

        # Important 4: keyboard accessibility for Enter/Space on cards & SVG nodes
        self.assertIn('addEventListener("keydown"', js)

        # Important 5: avoid hardcoded top: 126px colliding with sticky header
        self.assertNotIn("top: 126px;", css)


if __name__ == "__main__":
    unittest.main()
