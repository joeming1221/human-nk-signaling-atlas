#!/usr/bin/env python3
"""SSOT validator and builder for the Human NK & Cross-Lineage Signaling Atlas."""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

MOUSE_LEAK_RE = re.compile(
    r"\b(Ly49[A-Za-z0-9_-]*|Klra[0-9A-Za-z_-]*|NKG2D-S|murine|mouse-specific)\b",
    re.IGNORECASE,
)
PUBMED_URL_RE = re.compile(r"https://pubmed\.ncbi\.nlm\.nih\.gov/(\d+)/")

VALID_SYSTEMS = {"tyrosine", "non_tyrosine"}
VALID_LINEAGES = {"nk", "t", "b", "myeloid"}
VALID_ROLES = {"activating", "costimulatory", "switch", "inhibitory"}
VALID_POLARITIES = {"activating", "costimulatory", "switch", "inhibitory", "hub", "effector"}
VALID_RELATIONS = {"activates", "recruits", "inhibits", "modulates"}
VALID_MODULE_CATEGORIES = {"acute_integration", "education_licensing"}
VALID_SOURCE_TYPES = {"abstract", "pmc_oa_fulltext"}

LINEAGE_LABELS = {
    "nk": "人源 NK 细胞（主干）",
    "t": "人源 T 细胞",
    "b": "人源 B 细胞",
    "myeloid": "人源髓系细胞",
}
ROLE_LABELS = {
    "activating": "激活型",
    "costimulatory": "共刺激型",
    "switch": "双向开关型",
    "inhibitory": "抑制型",
}
SYSTEM_LABELS = {
    "tyrosine": "酪氨酸模体体系",
    "non_tyrosine": "非酪氨酸模体体系",
}
LINEAGE_ORDER = ["nk", "t", "b", "myeloid"]


def load_pubmed_cache(cache_dir: Path) -> set[str]:
    """Load verified PMIDs from data/pubmed_cache/corpus_index.json."""
    index_path = cache_dir / "corpus_index.json"
    if not index_path.exists():
        raise FileNotFoundError(f"Missing PubMed corpus index: {index_path}")
    raw = json.loads(index_path.read_text(encoding="utf-8"))
    pmids_map = raw.get("pmids")
    if not isinstance(pmids_map, dict):
        raise ValueError("corpus_index.json must contain a 'pmids' object")
    return {str(k).strip() for k in pmids_map.keys() if str(k).strip()}


def _iter_strings(obj: Any, path: str = "") -> list[tuple[str, str]]:
    found: list[tuple[str, str]] = []
    if isinstance(obj, str):
        found.append((path, obj))
    elif isinstance(obj, list):
        for idx, item in enumerate(obj):
            found.extend(_iter_strings(item, f"{path}[{idx}]"))
    elif isinstance(obj, dict):
        for key, val in obj.items():
            # Allow reference titles (which may mention mouse in review titles) while blocking curated content
            if path == "references" or path.startswith("references."):
                continue
            sub = f"{path}.{key}" if path else str(key)
            found.extend(_iter_strings(val, sub))
    return found


def _check_pmids(
    entity_label: str,
    pmids: Any,
    references: dict[str, Any],
    cached_pmids: set[str],
    errors: list[str],
) -> None:
    if not isinstance(pmids, list) or len(pmids) == 0:
        errors.append(f"{entity_label}: must bind at least 1 PMID")
        return
    for pmid in pmids:
        p = str(pmid).strip()
        if p not in references:
            errors.append(f"{entity_label}: PMID {p} missing from references registry")
        if p not in cached_pmids:
            errors.append(f"{entity_label}: PMID {p} not found in local pubmed_cache")


def _check_non_empty_str(entity_label: str, field: str, value: Any, errors: list[str]) -> None:
    if not isinstance(value, str) or not value.strip():
        errors.append(f"{entity_label}.{field}: must be a non-empty string")


def validate_atlas_data(data: dict[str, Any], cached_pmids: set[str]) -> list[str]:
    """Validate schema, PubMed grounding, human-only purity, and referential integrity."""
    errors: list[str] = []

    required_top = {"meta", "motifs", "receptors", "pathways", "integration_modules", "references"}
    for key in sorted(required_top):
        if key not in data:
            errors.append(f"Missing top-level key: {key}")
    if errors:
        return errors

    meta = data["meta"]
    if meta.get("species") != "Homo sapiens":
        errors.append(f"meta.species must be 'Homo sapiens', got {meta.get('species')!r}")
    _check_non_empty_str("meta", "title", meta.get("title"), errors)
    _check_non_empty_str("meta", "fallback_label", meta.get("fallback_label"), errors)
    _check_non_empty_str("meta", "license_notice", meta.get("license_notice"), errors)

    # Human-only mouse-leak guardrail across curated text fields
    for field_path, text in _iter_strings(data):
        match = MOUSE_LEAK_RE.search(text)
        if match:
            errors.append(
                f"仅人源约束违规 (mouse-specific leak) at {field_path}: matched {match.group(0)!r}"
            )

    references = data["references"]
    if not isinstance(references, dict) or not references:
        errors.append("references: must be a non-empty object")
        return errors

    for pmid_key, ref in references.items():
        p = str(pmid_key).strip()
        if str(ref.get("pmid", "")).strip() != p:
            errors.append(f"references.{p}: pmid field mismatch")
        expected_url = f"https://pubmed.ncbi.nlm.nih.gov/{p}/"
        if ref.get("url") != expected_url:
            errors.append(f"references.{p}: url must be {expected_url}, got {ref.get('url')!r}")
        if p not in cached_pmids:
            errors.append(f"references.{p}: PMID {p} not found in local pubmed_cache")
        if ref.get("source_type") not in VALID_SOURCE_TYPES:
            errors.append(f"references.{p}: invalid source_type {ref.get('source_type')!r}")
        _check_non_empty_str(f"references.{p}", "title", ref.get("title"), errors)

    # Motifs
    motif_ids: set[str] = set()
    for motif in data["motifs"]:
        mid = motif.get("id", "")
        label = f"motifs[{mid}]"
        _check_non_empty_str(label, "id", mid, errors)
        if mid in motif_ids:
            errors.append(f"{label}: duplicate motif id")
        motif_ids.add(mid)
        if motif.get("system") not in VALID_SYSTEMS:
            errors.append(f"{label}.system: invalid value {motif.get('system')!r}")
        for f in ("name", "chinese_name", "consensus_sequence", "trigger_mechanism", "pathway_summary"):
            _check_non_empty_str(label, f, motif.get(f), errors)
        if not isinstance(motif.get("proximal_effectors"), list) or not motif["proximal_effectors"]:
            errors.append(f"{label}.proximal_effectors: must be a non-empty list")
        cross_notes = motif.get("cross_lineage_notes")
        if not isinstance(cross_notes, dict):
            errors.append(f"{label}.cross_lineage_notes: must be a dict")
        else:
            for lin in LINEAGE_ORDER:
                _check_non_empty_str(f"{label}.cross_lineage_notes", lin, cross_notes.get(lin), errors)
        _check_pmids(label, motif.get("pmids"), references, cached_pmids, errors)

    # Pathways
    pathways = data["pathways"]
    pathway_node_map: dict[str, set[str]] = {}
    for diagram_key in ("tyrosine_integration", "non_tyrosine_branches"):
        if diagram_key not in pathways:
            errors.append(f"pathways: missing required diagram '{diagram_key}'")
            continue
        diag = pathways[diagram_key]
        d_label = f"pathways.{diagram_key}"
        _check_non_empty_str(d_label, "title", diag.get("title"), errors)
        node_ids: set[str] = set()
        for node in diag.get("nodes", []):
            nid = node.get("id", "")
            n_label = f"{d_label}.nodes[{nid}]"
            _check_non_empty_str(n_label, "id", nid, errors)
            if nid in node_ids:
                errors.append(f"{n_label}: duplicate node id")
            node_ids.add(nid)
            for f in ("label", "sublabel", "layer", "description"):
                _check_non_empty_str(n_label, f, node.get(f), errors)
            if node.get("polarity") not in VALID_POLARITIES:
                errors.append(f"{n_label}.polarity: invalid {node.get('polarity')!r}")
            if not isinstance(node.get("x"), (int, float)) or not isinstance(node.get("y"), (int, float)):
                errors.append(f"{n_label}: x and y must be numbers")
            _check_pmids(n_label, node.get("pmids"), references, cached_pmids, errors)
        pathway_node_map[diagram_key] = node_ids

        edge_ids: set[str] = set()
        for edge in diag.get("edges", []):
            eid = edge.get("id", "")
            e_label = f"{d_label}.edges[{eid}]"
            _check_non_empty_str(e_label, "id", eid, errors)
            if eid in edge_ids:
                errors.append(f"{e_label}: duplicate edge id")
            edge_ids.add(eid)
            if edge.get("from") not in node_ids:
                errors.append(f"{e_label}.from: dangling node reference {edge.get('from')!r}")
            if edge.get("to") not in node_ids:
                errors.append(f"{e_label}.to: dangling node reference {edge.get('to')!r}")
            if edge.get("relation") not in VALID_RELATIONS:
                errors.append(f"{e_label}.relation: invalid {edge.get('relation')!r}")
            _check_non_empty_str(e_label, "label", edge.get("label"), errors)
            _check_pmids(e_label, edge.get("pmids"), references, cached_pmids, errors)

    # Receptors
    receptor_ids: set[str] = set()
    for rec in data["receptors"]:
        rid = rec.get("id", "")
        if rid in receptor_ids:
            errors.append(f"receptors[{rid}]: duplicate receptor id")
        receptor_ids.add(rid)

    for rec in data["receptors"]:
        rid = rec.get("id", "")
        r_label = f"receptors[{rid}]"
        _check_non_empty_str(r_label, "id", rid, errors)
        for f in (
            "name",
            "chinese_name",
            "expression_context",
            "adaptor_coupling",
            "downstream_effects",
            "cross_lineage_comparison",
            "evidence_summary",
        ):
            _check_non_empty_str(r_label, f, rec.get(f), errors)
        if rec.get("lineage") not in VALID_LINEAGES:
            errors.append(f"{r_label}.lineage: invalid {rec.get('lineage')!r}")
        if not isinstance(rec.get("is_nk_backbone"), bool):
            errors.append(f"{r_label}.is_nk_backbone: must be bool")
        if rec.get("role") not in VALID_ROLES:
            errors.append(f"{r_label}.role: invalid {rec.get('role')!r}")
        if not isinstance(rec.get("human_ligands"), list) or not rec["human_ligands"]:
            errors.append(f"{r_label}.human_ligands: must be non-empty list")
        if not isinstance(rec.get("signaling_steps"), list) or not rec["signaling_steps"]:
            errors.append(f"{r_label}.signaling_steps: must be non-empty list")

        rec_motifs = rec.get("motif_ids")
        if not isinstance(rec_motifs, list) or not rec_motifs:
            errors.append(f"{r_label}.motif_ids: must bind at least 1 motif")
        else:
            for mid in rec_motifs:
                if mid not in motif_ids:
                    errors.append(f"{r_label}.motif_ids: dangling motif reference {mid!r}")

        for pid in rec.get("paired_with", []):
            if pid not in receptor_ids:
                errors.append(f"{r_label}.paired_with: dangling receptor reference {pid!r}")

        diag_id = rec.get("pathway_diagram_id")
        p_nodes = rec.get("pathway_node_ids", [])
        if diag_id is not None:
            if diag_id not in pathway_node_map:
                errors.append(f"{r_label}.pathway_diagram_id: unknown diagram {diag_id!r}")
            else:
                for nid in p_nodes:
                    if nid not in pathway_node_map[diag_id]:
                        errors.append(
                            f"{r_label}.pathway_node_ids: node {nid!r} not in diagram {diag_id!r}"
                        )
        elif p_nodes:
            errors.append(f"{r_label}: pathway_node_ids non-empty while pathway_diagram_id is null")

        _check_pmids(r_label, rec.get("pmids"), references, cached_pmids, errors)

    # Integration modules
    mod_ids: set[str] = set()
    for mod in data["integration_modules"]:
        mod_id = mod.get("id", "")
        m_label = f"integration_modules[{mod_id}]"
        _check_non_empty_str(m_label, "id", mod_id, errors)
        if mod_id in mod_ids:
            errors.append(f"{m_label}: duplicate integration module id")
        mod_ids.add(mod_id)
        if mod.get("category") not in VALID_MODULE_CATEGORIES:
            errors.append(f"{m_label}.category: invalid {mod.get('category')!r}")
        _check_non_empty_str(m_label, "title", mod.get("title"), errors)
        _check_non_empty_str(m_label, "summary", mod.get("summary"), errors)
        if not isinstance(mod.get("key_points"), list) or not mod["key_points"]:
            errors.append(f"{m_label}.key_points: must be non-empty list")
        _check_pmids(m_label, mod.get("pmids"), references, cached_pmids, errors)

    return errors


def render_atlas_js(data: dict[str, Any]) -> str:
    """Serialize validated atlas data as an offline browser script."""
    payload = json.dumps(data, ensure_ascii=False, indent=2)
    return f"window.ATLAS_DATA = {payload};\n"


def _escape_md_cell(text: str) -> str:
    return text.replace("|", "\\|").replace("\n", " ").strip()


def _render_receptor_table_md(data: dict[str, Any]) -> str:
    motif_name_map = {m["id"]: m["name"] for m in data["motifs"]}
    lines = [
        "| 免疫细胞谱系 | 受体名称 | 功能方向 | 人源配体 | 偶联/胞内模体 | 关键信号摘要 | PubMed 文献 |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ]
    ordered = sorted(
        data["receptors"],
        key=lambda r: (LINEAGE_ORDER.index(r["lineage"]), r["role"], r["name"]),
    )
    for rec in ordered:
        lin = LINEAGE_LABELS[rec["lineage"]]
        role = ROLE_LABELS[rec["role"]]
        ligands = "、".join(rec["human_ligands"])
        motifs = " + ".join(motif_name_map[mid] for mid in rec["motif_ids"])
        coupling = f"{rec['adaptor_coupling']}（{motifs}）"
        summary = " → ".join(rec["signaling_steps"])
        pmid_links = " ".join(
            f"[PMID:{p}](https://pubmed.ncbi.nlm.nih.gov/{p}/)" for p in rec["pmids"]
        )
        row = " | ".join(
            [
                _escape_md_cell(lin),
                _escape_md_cell(f"**{rec['name']}**（{rec['chinese_name']}）"),
                _escape_md_cell(role),
                _escape_md_cell(ligands),
                _escape_md_cell(coupling),
                _escape_md_cell(summary),
                pmid_links,
            ]
        )
        lines.append(f"| {row} |")
    return "\n".join(lines)


def _render_cross_lineage_matrix_md(data: dict[str, Any]) -> str:
    lines = [
        "| 胞内模体（体系） | 保守序列特征（文献核实） | 人源 NK 细胞（主干） | 人源 T 细胞 | 人源 B 细胞 | 人源髓系细胞 |",
        "| --- | --- | --- | --- | --- | --- |",
    ]
    for motif in data["motifs"]:
        mid = motif["id"]
        sys_label = SYSTEM_LABELS[motif["system"]]
        cells: list[str] = [
            _escape_md_cell(f"**{motif['name']}**（{motif['chinese_name']} · {sys_label}）"),
            _escape_md_cell(f"`{motif['consensus_sequence']}`"),
        ]
        for lin in LINEAGE_ORDER:
            matched = [
                f"{r['name']}（{ROLE_LABELS[r['role']]}）"
                for r in data["receptors"]
                if r["lineage"] == lin and mid in r["motif_ids"]
            ]
            if matched:
                cells.append(_escape_md_cell("；".join(matched)))
            else:
                cells.append("该谱系无经典代表")
        lines.append(f"| {' | '.join(cells)} |")
    return "\n".join(lines)


def _render_references_md(data: dict[str, Any]) -> str:
    refs = sorted(
        data["references"].values(),
        key=lambda r: (str(r.get("pubdate", ""))[:4], r["pmid"]),
        reverse=True,
    )
    lines = [
        "| PMID | 年份 / 期刊 | 文献标题 | 核验来源 | 支撑主题 |",
        "| --- | --- | --- | --- | --- |",
    ]
    for ref in refs:
        pmid = ref["pmid"]
        src_badge = "PMC OA 全文" if ref["source_type"] == "pmc_oa_fulltext" else "PubMed 摘要"
        topics = "、".join(ref.get("supported_topics", [])) or "基础框架"
        row = " | ".join(
            [
                f"[{pmid}](https://pubmed.ncbi.nlm.nih.gov/{pmid}/)",
                _escape_md_cell(f"{ref.get('pubdate', '')} · *{ref.get('journal', '')}*"),
                _escape_md_cell(ref["title"]),
                src_badge,
                _escape_md_cell(topics),
            ]
        )
        lines.append(f"| {row} |")
    return "\n".join(lines)


def _replace_auto_block(md_text: str, block_name: str, replacement: str) -> str:
    start_marker = f"<!-- AUTO:{block_name}:START -->"
    end_marker = f"<!-- AUTO:{block_name}:END -->"
    pattern = re.compile(
        re.escape(start_marker) + r".*?" + re.escape(end_marker),
        re.DOTALL,
    )
    if not pattern.search(md_text):
        raise ValueError(f"Missing auto-sync markers for {block_name}")
    new_block = f"{start_marker}\n{replacement}\n{end_marker}"
    return pattern.sub(lambda _: new_block, md_text, count=1)


def sync_markdown_blocks(md_text: str, data: dict[str, Any]) -> str:
    """Update only the three AUTO-marked sections while preserving all surrounding prose/notes."""
    updated = _replace_auto_block(md_text, "RECEPTOR_TABLE", _render_receptor_table_md(data))
    updated = _replace_auto_block(updated, "CROSS_LINEAGE_MATRIX", _render_cross_lineage_matrix_md(data))
    updated = _replace_auto_block(updated, "REFERENCES", _render_references_md(data))
    return updated


def validate_markdown_consistency(md_text: str, data: dict[str, Any]) -> list[str]:
    """Verify receptor names, motif names, and PubMed PMIDs align between Markdown and atlas_data.json."""
    errors: list[str] = []
    for rec in data["receptors"]:
        if rec["name"] not in md_text:
            errors.append(f"Markdown missing receptor: {rec['name']}")
    for motif in data["motifs"]:
        if motif["name"] not in md_text:
            errors.append(f"Markdown missing motif: {motif['name']}")

    expected_pmids = set(data["references"].keys())
    found_pmids = set(PUBMED_URL_RE.findall(md_text))
    missing_pmids = sorted(expected_pmids - found_pmids)
    extra_pmids = sorted(found_pmids - expected_pmids)
    for p in missing_pmids:
        errors.append(f"Markdown missing PubMed URL for registered PMID: {p}")
    for p in extra_pmids:
        errors.append(f"Markdown cites unregistered PMID URL: {p}")

    # Verify AUTO blocks are in sync with atlas_data.json while ignoring prose/user notes outside markers
    has_all_markers = all(
        f"<!-- AUTO:{name}:START -->" in md_text and f"<!-- AUTO:{name}:END -->" in md_text
        for name in ("RECEPTOR_TABLE", "CROSS_LINEAGE_MATRIX", "REFERENCES")
    )
    if has_all_markers:
        expected_md = sync_markdown_blocks(md_text, data)
        if expected_md != md_text:
            errors.append("Markdown AUTO blocks are out of sync with data/atlas_data.json; run --sync-md")
    return errors


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Validate and build Human NK Signaling Atlas assets.")
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--check", action="store_true", help="Validate atlas_data.json and markdown consistency.")
    parser.add_argument("--build-js", action="store_true", help="Generate data/atlas_data.js.")
    parser.add_argument("--sync-md", action="store_true", help="Sync AUTO blocks in study guide markdown.")
    args = parser.parse_args(argv)

    root: Path = args.root
    cache_dir = root / "data" / "pubmed_cache"
    atlas_json_path = root / "data" / "atlas_data.json"
    atlas_js_path = root / "data" / "atlas_data.js"
    md_path = root / "docs" / "human-nk-signaling-study-guide.md"

    cached_pmids = load_pubmed_cache(cache_dir)
    data = json.loads(atlas_json_path.read_text(encoding="utf-8"))

    errors = validate_atlas_data(data, cached_pmids)
    if errors:
        print(f"VALIDATION FAILED ({len(errors)} errors):", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    if args.build_js:
        atlas_js_path.write_text(render_atlas_js(data), encoding="utf-8")
        print(f"Built {atlas_js_path}")

    if args.sync_md:
        if not md_path.exists():
            print(f"Markdown file not found: {md_path}", file=sys.stderr)
            return 1
        md_text = md_path.read_text(encoding="utf-8")
        synced = sync_markdown_blocks(md_text, data)
        md_path.write_text(synced, encoding="utf-8")
        print(f"Synced AUTO blocks in {md_path}")

    if args.check:
        expected_js = render_atlas_js(data)
        if not atlas_js_path.exists():
            print(f"JS SYNC CHECK FAILED: missing {atlas_js_path}; run --build-js", file=sys.stderr)
            return 1
        if atlas_js_path.read_text(encoding="utf-8") != expected_js:
            print(f"JS SYNC CHECK FAILED: {atlas_js_path} is out of sync with {atlas_json_path}; run --build-js", file=sys.stderr)
            return 1
        if md_path.exists():
            md_errors = validate_markdown_consistency(md_path.read_text(encoding="utf-8"), data)
            if md_errors:
                print(f"MARKDOWN CONSISTENCY FAILED ({len(md_errors)} errors):", file=sys.stderr)
                for err in md_errors:
                    print(f"  - {err}", file=sys.stderr)
                return 1

    print("OK: 0 validation errors.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
