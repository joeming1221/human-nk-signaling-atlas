import copy
import json
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCRIPTS_DIR = ROOT / "scripts"
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))


def make_minimal_valid_atlas() -> dict:
    return {
        "meta": {
            "title": "人源免疫细胞受体与胞内信号模体学习图谱",
            "species": "Homo sapiens",
            "fallback_label": "当前已检索文献未明文详述",
            "license_notice": "请查阅 https://pubmed.ncbi.nlm.nih.gov/disclaimer/ 与 https://www.ncbi.nlm.nih.gov/home/about/policies/",
        },
        "motifs": [
            {
                "id": "ITAM",
                "name": "ITAM",
                "chinese_name": "免疫受体酪氨酸激活模体",
                "system": "tyrosine",
                "consensus_sequence": "YxxL/I-X(6-8)-YxxL/I",
                "trigger_mechanism": "配体交联后由 Src 家族激酶磷酸化双酪氨酸",
                "proximal_effectors": ["SYK", "ZAP70"],
                "pathway_summary": "招募 Syk/ZAP-70 触发下游级联",
                "cross_lineage_notes": {
                    "nk": "经由接头蛋白传导激活信号",
                    "t": "TCR/CD3 复合体核心激活单元",
                    "b": "BCR CD79a/CD79b 传导",
                    "myeloid": "FcR 及 DAP12 偶联受体",
                },
                "pmids": ["35757695"],
            },
            {
                "id": "ITIM",
                "name": "ITIM",
                "chinese_name": "免疫受体酪氨酸抑制模体",
                "system": "tyrosine",
                "consensus_sequence": "I/V/L/SxYxxL/V",
                "trigger_mechanism": "配体结合后酪氨酸磷酸化并招募磷酸酶",
                "proximal_effectors": ["SHP-1", "SHP-2"],
                "pathway_summary": "去磷酸化近端激活节点抑制细胞活化",
                "cross_lineage_notes": {
                    "nk": "KIR 与 CD94/NKG2A 核心抑制模体",
                    "t": "PD-1 等抑制性检查点",
                    "b": "FcgammaRIIB 等抑制受体",
                    "myeloid": "LILRB 等髓系抑制受体",
                },
                "pmids": ["23516982"],
            },
            {
                "id": "ITSM",
                "name": "ITSM",
                "chinese_name": "免疫受体酪氨酸开关模体",
                "system": "tyrosine",
                "consensus_sequence": "TxYxxV/I",
                "trigger_mechanism": "依据 SAP 或磷酸酶招募切换激活/抑制方向",
                "proximal_effectors": ["SAP", "SHP-2"],
                "pathway_summary": "双向开关调控",
                "cross_lineage_notes": {
                    "nk": "CD244 (2B4) 核心模体",
                    "t": "PD-1 胞内区与 ITIM 共存",
                    "b": "SLAM 家族成员表达",
                    "myeloid": "该谱系无经典代表",
                },
                "pmids": ["17215871"],
            },
        ],
        "receptors": [
            {
                "id": "nk_cd16",
                "name": "CD16 (FcγRIIIa)",
                "chinese_name": "低亲和力 IgG Fc 受体 IIIa",
                "lineage": "nk",
                "is_nk_backbone": True,
                "role": "activating",
                "paired_with": [],
                "expression_context": "稳态固有表达于人外周血 CD56dim NK 细胞",
                "human_ligands": ["IgG Fc 段（抗体包被靶细胞）"],
                "adaptor_coupling": "CD3ζ / FcRγ 同源或异源二聚体",
                "motif_ids": ["ITAM"],
                "pathway_diagram_id": "tyrosine_integration",
                "pathway_node_ids": ["n_cd16", "n_syk"],
                "signaling_steps": ["结合 IgG Fc", "接头蛋白 ITAM 磷酸化", "招募 SYK/ZAP70"],
                "downstream_effects": "强效触发 ADCC 脱颗粒杀伤与细胞因子分泌",
                "cross_lineage_comparison": "与 T 细胞 TCR/CD3 共享 CD3ζ ITAM 语法",
                "pmids": ["35757695"],
                "evidence_summary": "综述明确列举 CD16 为依赖 ITAM 接头蛋白的人源 NK 激活受体。",
            },
            {
                "id": "t_pd1",
                "name": "PD-1 (CD279)",
                "chinese_name": "程序性死亡受体-1",
                "lineage": "t",
                "is_nk_backbone": False,
                "role": "inhibitory",
                "paired_with": [],
                "expression_context": "主要表达于活化 T 细胞（亦见于肿瘤患者部分 NK 细胞）",
                "human_ligands": ["PD-L1", "PD-L2"],
                "adaptor_coupling": "受体胞内尾直接携带模体",
                "motif_ids": ["ITIM", "ITSM"],
                "pathway_diagram_id": None,
                "pathway_node_ids": [],
                "signaling_steps": ["结合 PD-L1", "ITIM 与 ITSM 磷酸化", "招募磷酸酶抑制活化"],
                "downstream_effects": "抑制 T/NK 效应功能维持免疫耐受",
                "cross_lineage_comparison": "人源肿瘤患者 NK 细胞亦可诱导表达 PD-1",
                "pmids": ["30778167", "17215871"],
                "evidence_summary": "综述确认 PD-1 为 T 细胞及肿瘤患者 NK 细胞的重要抑制检查点。",
            },
        ],
        "pathways": {
            "tyrosine_integration": {
                "id": "tyrosine_integration",
                "title": "酪氨酸模体激活与抑制整合主图",
                "subtitle": "人源 NK 细胞核心通路",
                "nodes": [
                    {
                        "id": "n_cd16",
                        "label": "CD16 + ITAM 接头",
                        "sublabel": "CD3ζ / FcRγ",
                        "layer": "receptor",
                        "polarity": "activating",
                        "description": "结合 IgG Fc 并通过 ITAM 启动激活级联",
                        "x": 120,
                        "y": 80,
                        "pmids": ["35757695"],
                    },
                    {
                        "id": "n_syk",
                        "label": "SYK / ZAP70",
                        "sublabel": "近端酪氨酸激酶",
                        "layer": "proximal",
                        "polarity": "hub",
                        "description": "结合双磷酸化 ITAM 向下游传递信号",
                        "x": 120,
                        "y": 220,
                        "pmids": ["35757695"],
                    },
                ],
                "edges": [
                    {
                        "id": "e_cd16_syk",
                        "from": "n_cd16",
                        "to": "n_syk",
                        "relation": "activates",
                        "label": "ITAM 磷酸化招募",
                        "pmids": ["35757695"],
                    }
                ],
            },
            "non_tyrosine_branches": {
                "id": "non_tyrosine_branches",
                "title": "非酪氨酸类模体信号分支图",
                "subtitle": "独立信号通路",
                "nodes": [
                    {
                        "id": "n_nt_stub",
                        "label": "示例节点",
                        "sublabel": "占位",
                        "layer": "receptor",
                        "polarity": "costimulatory",
                        "description": "测试节点",
                        "x": 100,
                        "y": 100,
                        "pmids": ["23516982"],
                    }
                ],
                "edges": [],
            },
        },
        "integration_modules": [
            {
                "id": "mod_acute",
                "title": "急性免疫突触整合",
                "category": "acute_integration",
                "summary": "多激活受体协同触发，抑制受体实时截断。",
                "key_points": ["协同激活", "抑制截断 Crk"],
                "pmids": ["23516982"],
            },
            {
                "id": "mod_edu",
                "title": "NK 细胞教育/授权（Licensing）",
                "category": "education_licensing",
                "summary": "自源 HLA-I 抑制性受体维持 NK 功能应答稳态。",
                "key_points": ["可逆授权模型"],
                "pmids": ["23516982"],
            },
        ],
        "references": {
            "35757695": {
                "pmid": "35757695",
                "title": "Role of the ITAM-Bearing Receptors Expressed by Natural Killer Cells in Cancer.",
                "authors": "Example A",
                "journal": "Frontiers in immunology",
                "pubdate": "2022",
                "doi": "10.3389/fimmu.2022.000001",
                "url": "https://pubmed.ncbi.nlm.nih.gov/35757695/",
                "source_type": "abstract",
                "supported_topics": ["ITAM", "CD16"],
            },
            "23516982": {
                "pmid": "23516982",
                "title": "Controlling natural killer cell responses: integration of signals for activation and inhibition.",
                "authors": "Long EO",
                "journal": "Annual review of immunology",
                "pubdate": "2013",
                "doi": "10.1146/annurev-immunol-020711-075005",
                "url": "https://pubmed.ncbi.nlm.nih.gov/23516982/",
                "source_type": "abstract",
                "supported_topics": ["ITIM", "signal integration", "licensing"],
            },
            "17215871": {
                "pmid": "17215871",
                "title": "The role of SLAM family receptors in immune cell signaling.",
                "authors": "Example B",
                "journal": "Biochemistry and cell biology",
                "pubdate": "2006",
                "doi": "",
                "url": "https://pubmed.ncbi.nlm.nih.gov/17215871/",
                "source_type": "abstract",
                "supported_topics": ["ITSM"],
            },
            "30778167": {
                "pmid": "30778167",
                "title": "Human NK cells: surface receptors, inhibitory checkpoints, and translational applications.",
                "authors": "Example C",
                "journal": "Cellular & molecular immunology",
                "pubdate": "2019",
                "doi": "",
                "url": "https://pubmed.ncbi.nlm.nih.gov/30778167/",
                "source_type": "abstract",
                "supported_topics": ["PD-1"],
            },
        },
    }


class TestValidateAndBuild(unittest.TestCase):
    def setUp(self) -> None:
        self.cached_pmids = {"35757695", "23516982", "17215871", "30778167"}

    def test_valid_minimal_atlas_passes_validation(self) -> None:
        import validate_and_build as vb

        data = make_minimal_valid_atlas()
        errors = vb.validate_atlas_data(data, self.cached_pmids)
        self.assertEqual(errors, [])

    def test_rejects_uncached_or_malformed_pmid_url(self) -> None:
        import validate_and_build as vb

        data = make_minimal_valid_atlas()
        data["receptors"][0]["pmids"].append("99999999")
        data["references"]["35757695"]["url"] = "http://wrong.example/35757695"
        errors = vb.validate_atlas_data(data, self.cached_pmids)
        joined = "\n".join(errors)
        self.assertIn("99999999", joined)
        self.assertIn("https://pubmed.ncbi.nlm.nih.gov/35757695/", joined)

    def test_rejects_mouse_specific_leakage(self) -> None:
        import validate_and_build as vb

        for forbidden in ["Ly49D", "NKG2D-S", "murine NK"]:
            data = make_minimal_valid_atlas()
            data["receptors"][0]["evidence_summary"] = f"该综述提及 {forbidden} 通路。"
            errors = vb.validate_atlas_data(data, self.cached_pmids)
            self.assertTrue(
                any("mouse" in e.lower() or "人源" in e for e in errors),
                f"Expected mouse leakage error for {forbidden}, got {errors}",
            )

    def test_many_to_many_motif_decoupling(self) -> None:
        import validate_and_build as vb

        data = make_minimal_valid_atlas()
        self.assertEqual(vb.validate_atlas_data(data, self.cached_pmids), [])
        md_template = (
            "<!-- AUTO:RECEPTOR_TABLE:START -->\n<!-- AUTO:RECEPTOR_TABLE:END -->\n"
            "<!-- AUTO:CROSS_LINEAGE_MATRIX:START -->\n<!-- AUTO:CROSS_LINEAGE_MATRIX:END -->\n"
            "<!-- AUTO:REFERENCES:START -->\n<!-- AUTO:REFERENCES:END -->\n"
        )
        synced = vb.sync_markdown_blocks(md_template, data)
        # PD-1 carries both ITIM and ITSM, so it must appear in both motif rows under T column
        itim_row = [line for line in synced.splitlines() if line.startswith("| **ITIM**")][0]
        itsm_row = [line for line in synced.splitlines() if line.startswith("| **ITSM**")][0]
        self.assertIn("PD-1 (CD279)", itim_row)
        self.assertIn("PD-1 (CD279)", itsm_row)
        # Empty lineage cell must render explicit pedagogical placeholder
        self.assertIn("该谱系无经典代表", itsm_row)

    def test_rejects_dangling_motif_or_pathway_edge_reference(self) -> None:
        import validate_and_build as vb

        data = make_minimal_valid_atlas()
        data["receptors"][0]["motif_ids"].append("NON_EXISTENT_MOTIF")
        data["pathways"]["tyrosine_integration"]["edges"][0]["to"] = "missing_node"
        errors = vb.validate_atlas_data(data, self.cached_pmids)
        joined = "\n".join(errors)
        self.assertIn("NON_EXISTENT_MOTIF", joined)
        self.assertIn("missing_node", joined)

    def test_sync_markdown_preserves_user_annotations(self) -> None:
        import validate_and_build as vb

        data = make_minimal_valid_atlas()
        user_note = "> 我的学习批注：记住 CD16 的 ADCC 与 PD-1 双模体！"
        md_template = (
            f"# 学习笔记\n\n{user_note}\n\n"
            "<!-- AUTO:RECEPTOR_TABLE:START -->\n旧表格\n<!-- AUTO:RECEPTOR_TABLE:END -->\n\n"
            "正文精讲段落保持不变。\n\n"
            "<!-- AUTO:CROSS_LINEAGE_MATRIX:START -->\n旧矩阵\n<!-- AUTO:CROSS_LINEAGE_MATRIX:END -->\n\n"
            "<!-- AUTO:REFERENCES:START -->\n旧文献\n<!-- AUTO:REFERENCES:END -->\n"
        )
        synced = vb.sync_markdown_blocks(md_template, data)
        self.assertIn(user_note, synced)
        self.assertIn("正文精讲段落保持不变。", synced)
        self.assertNotIn("旧表格", synced)
        self.assertIn("CD16 (FcγRIIIa)", synced)
        self.assertIn("https://pubmed.ncbi.nlm.nih.gov/35757695/", synced)

    def test_markdown_consistency_detects_missing_receptor_or_pmid(self) -> None:
        import validate_and_build as vb

        data = make_minimal_valid_atlas()
        incomplete_md = (
            "这里只提到 CD16 (FcγRIIIa) 和 https://pubmed.ncbi.nlm.nih.gov/35757695/ "
            "以及未登记文献 https://pubmed.ncbi.nlm.nih.gov/12345678/。"
        )
        errors = vb.validate_markdown_consistency(incomplete_md, data)
        joined = "\n".join(errors)
        self.assertIn("PD-1 (CD279)", joined)
        self.assertIn("23516982", joined)
        self.assertIn("12345678", joined)

    def test_load_pubmed_cache_and_render_atlas_js(self) -> None:
        import validate_and_build as vb

        with tempfile.TemporaryDirectory() as tmp:
            cache_dir = Path(tmp)
            (cache_dir / "corpus_index.json").write_text(
                json.dumps({"pmids": {"35757695": {"title": "T", "source_type": "abstract", "cache_file": "a.json"}}}),
                encoding="utf-8",
            )
            loaded = vb.load_pubmed_cache(cache_dir)
            self.assertEqual(loaded, {"35757695"})

        js_text = vb.render_atlas_js(make_minimal_valid_atlas())
        self.assertTrue(js_text.startswith("window.ATLAS_DATA = "))
        self.assertTrue(js_text.rstrip().endswith(";"))

    def test_production_atlas_data_passes_all_constraints(self) -> None:
        import validate_and_build as vb

        atlas_path = ROOT / "data" / "atlas_data.json"
        js_path = ROOT / "data" / "atlas_data.js"
        data = json.loads(atlas_path.read_text(encoding="utf-8"))
        cached_pmids = vb.load_pubmed_cache(ROOT / "data" / "pubmed_cache")

        errors = vb.validate_atlas_data(data, cached_pmids)
        self.assertEqual(errors, [], f"Production validation errors: {errors}")

        receptors = data["receptors"]
        self.assertGreaterEqual(len(receptors), 30)
        self.assertLessEqual(len(receptors), 45)

        systems = {m["system"] for m in data["motifs"]}
        self.assertEqual(systems, {"tyrosine", "non_tyrosine"})
        self.assertTrue(any(len(r["motif_ids"]) >= 2 for r in receptors))

        counts = {}
        for r in receptors:
            counts[r["lineage"]] = counts.get(r["lineage"], 0) + 1
        self.assertEqual(set(counts.keys()), {"nk", "t", "b", "myeloid"})
        self.assertGreater(counts["nk"], counts["t"])
        self.assertGreater(counts["nk"], counts["b"])
        self.assertGreater(counts["nk"], counts["myeloid"])

        self.assertIn("tyrosine_integration", data["pathways"])
        self.assertIn("non_tyrosine_branches", data["pathways"])
        self.assertGreater(len(data["pathways"]["tyrosine_integration"]["edges"]), 5)
        self.assertGreater(len(data["pathways"]["non_tyrosine_branches"]["edges"]), 4)

        cats = {m["category"] for m in data["integration_modules"]}
        self.assertEqual(cats, {"acute_integration", "education_licensing"})

        js_text = js_path.read_text(encoding="utf-8")
        self.assertTrue(js_text.startswith("window.ATLAS_DATA = "))

    def test_production_markdown_consistent_with_atlas_data(self) -> None:
        import validate_and_build as vb

        md_path = ROOT / "docs" / "human-nk-signaling-study-guide.md"
        atlas_path = ROOT / "data" / "atlas_data.json"
        md_text = md_path.read_text(encoding="utf-8")
        data = json.loads(atlas_path.read_text(encoding="utf-8"))

        self.assertIn("https://pubmed.ncbi.nlm.nih.gov/disclaimer/", md_text)
        self.assertIn("https://www.ncbi.nlm.nih.gov/home/about/policies/", md_text)
        for marker in ("RECEPTOR_TABLE", "CROSS_LINEAGE_MATRIX", "REFERENCES"):
            self.assertIn(f"<!-- AUTO:{marker}:START -->", md_text)
            self.assertIn(f"<!-- AUTO:{marker}:END -->", md_text)
        self.assertGreaterEqual(md_text.count("```mermaid"), 2)
        self.assertEqual(vb.validate_markdown_consistency(md_text, data), [])

    def test_check_detects_stale_atlas_js_and_auto_blocks(self) -> None:
        import validate_and_build as vb

        data = make_minimal_valid_atlas()
        with tempfile.TemporaryDirectory() as tmp:
            troot = Path(tmp)
            (troot / "data" / "pubmed_cache").mkdir(parents=True)
            (troot / "docs").mkdir(parents=True)
            (troot / "data" / "pubmed_cache" / "corpus_index.json").write_text(
                json.dumps({"pmids": {k: {"title": v["title"], "source_type": "abstract", "cache_file": "x.json"} for k, v in data["references"].items()}}),
                encoding="utf-8",
            )
            (troot / "data" / "atlas_data.json").write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
            # Stale atlas_data.js must fail --check
            (troot / "data" / "atlas_data.js").write_text("window.ATLAS_DATA = {};\n", encoding="utf-8")
            md_ok = vb.sync_markdown_blocks(
                "<!-- AUTO:RECEPTOR_TABLE:START -->\n<!-- AUTO:RECEPTOR_TABLE:END -->\n"
                "<!-- AUTO:CROSS_LINEAGE_MATRIX:START -->\n<!-- AUTO:CROSS_LINEAGE_MATRIX:END -->\n"
                "<!-- AUTO:REFERENCES:START -->\n<!-- AUTO:REFERENCES:END -->\n",
                data,
            )
            (troot / "docs" / "human-nk-signaling-study-guide.md").write_text(md_ok, encoding="utf-8")
            self.assertEqual(vb.main(["--root", str(troot), "--check"]), 1)

            # Fresh JS + drifted AUTO block must also fail --check
            (troot / "data" / "atlas_data.js").write_text(vb.render_atlas_js(data), encoding="utf-8")
            drifted_md = md_ok.replace("低亲和力 IgG Fc 受体 IIIa", "过期旧描述")
            (troot / "docs" / "human-nk-signaling-study-guide.md").write_text(drifted_md, encoding="utf-8")
            self.assertEqual(vb.main(["--root", str(troot), "--check"]), 1)

    def test_production_citations_and_hemitam_pathway_accuracy(self) -> None:
        data = json.loads((ROOT / "data" / "atlas_data.json").read_text(encoding="utf-8"))
        by_id = {r["id"]: r for r in data["receptors"]}

        # Critical 1: zero unbacked claims / mismatched PMIDs
        self.assertNotIn("YXXM", by_id["nk_cd96"]["adaptor_coupling"])
        self.assertNotIn("33013909", by_id["nk_cd27"]["pmids"])
        self.assertNotIn("35408889", by_id["b_fcgr2b"]["pmids"])
        if "纳米簇" in by_id["t_cd226"]["cross_lineage_comparison"]:
            self.assertIn("37596248", by_id["t_cd226"]["pmids"])
            self.assertIn("37596248", data["references"])

        # Critical 2: hemITAM receptors must connect to a dedicated hemITAM node, not ITAM adaptor node
        diag = data["pathways"]["tyrosine_integration"]
        hemitam_edges = [e for e in diag["edges"] if e["from"] == "n_hemitam_rec"]
        self.assertTrue(hemitam_edges, "Missing edge from n_hemitam_rec")
        self.assertTrue(
            all(e["to"] != "n_itam_syk" for e in hemitam_edges),
            "n_hemitam_rec must not connect directly into ITAM adaptor node n_itam_syk",
        )

    def test_slp76_vav1_lat_plcg_causal_hierarchy(self) -> None:
        data = json.loads((ROOT / "data" / "atlas_data.json").read_text(encoding="utf-8"))
        diag = data["pathways"]["tyrosine_integration"]
        nodes = {n["id"]: n for n in diag["nodes"]}
        edge_pairs = {(e["from"], e["to"]): e for e in diag["edges"]}

        # Separate explicit nodes for LAT/NTAL, SLP-76, PI3K-Akt, Vav1, PLCγ1/2, Cytoskeleton/NF-κB
        for nid in ("n_lat_ntal", "n_slp76", "n_pi3k_akt", "n_vav1", "n_plcg", "n_actin_nfkb"):
            self.assertIn(nid, nodes, f"Missing dedicated hierarchy node {nid}")

        # Exact vertical ordering (strictly top-to-bottom causal layers):
        # L3 (SLP-76 / LAT) < L4 (Vav1) < L5 (PLCγ / Actin+NF-κB) < L6 (Effectors)
        self.assertLess(nodes["n_slp76"]["y"], nodes["n_vav1"]["y"])
        self.assertLess(nodes["n_vav1"]["y"], nodes["n_plcg"]["y"])
        self.assertLess(nodes["n_plcg"]["y"], nodes["n_cytotox"]["y"])

        # Key PubMed-verified causal edges
        required_edges = [
            ("n_itam_syk", "n_lat_ntal"),
            ("n_itam_syk", "n_slp76"),
            ("n_dap10_yinm", "n_slp76"),
            ("n_itsm_sap", "n_slp76"),
            ("n_slp76", "n_vav1"),
            ("n_vav1", "n_plcg"),
            ("n_lat_ntal", "n_plcg"),
            ("n_vav1", "n_actin_nfkb"),
            ("n_pi3k_akt", "n_actin_nfkb"),
            ("n_itim_shp", "n_vav1"),
            ("n_itim_shp", "n_lat_ntal"),
            ("n_itim_shp", "n_plcg"),
        ]
        for pair in required_edges:
            self.assertIn(pair, edge_pairs, f"Missing required causal edge {pair}")

        # NKG2D-DAP10 is LAT-independent (PMID: 23396805)
        self.assertNotIn(("n_dap10_yinm", "n_lat_ntal"), edge_pairs)
        # SHP-1 inhibition edges must be marked as relation == "inhibits"
        for target in ("n_vav1", "n_lat_ntal", "n_plcg"):
            self.assertEqual(edge_pairs[("n_itim_shp", target)]["relation"], "inhibits")


if __name__ == "__main__":
    unittest.main()
