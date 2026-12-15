import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CACHE_DIR = ROOT / "data" / "pubmed_cache"


class TestPubmedCorpus(unittest.TestCase):
    def test_corpus_index_and_cached_files_valid(self) -> None:
        index_path = CACHE_DIR / "corpus_index.json"
        self.assertTrue(index_path.exists(), f"Missing {index_path}")
        corpus = json.loads(index_path.read_text(encoding="utf-8"))
        pmids = corpus.get("pmids", {})
        self.assertGreaterEqual(len(pmids), 20, "Corpus must contain at least 20 verified PubMed articles")

        oa_count = 0
        for pmid, meta in pmids.items():
            self.assertEqual(str(pmid).isdigit(), True, f"Invalid PMID key: {pmid}")
            self.assertTrue(meta.get("title"), f"Empty title for PMID {pmid}")
            source_type = meta.get("source_type")
            self.assertIn(source_type, {"abstract", "pmc_oa_fulltext"})
            cache_file = CACHE_DIR / meta["cache_file"]
            self.assertTrue(cache_file.exists(), f"Missing cache file {cache_file} for PMID {pmid}")

            raw = json.loads(cache_file.read_text(encoding="utf-8"))
            if source_type == "pmc_oa_fulltext":
                oa_count += 1
                self.assertEqual(str(raw.get("pmid")), str(pmid))
                self.assertTrue(raw.get("full_text") and len(raw["full_text"]) > 500)
            else:
                records = raw if isinstance(raw, list) else [raw]
                matched = [r for r in records if str(r.get("pmid")) == str(pmid)]
                self.assertTrue(matched, f"PMID {pmid} not found inside {cache_file}")
                rec = matched[0]
                self.assertTrue(rec.get("title"), f"Null title in {cache_file} for {pmid}")
                self.assertTrue(rec.get("abstract"), f"Null abstract in {cache_file} for {pmid}")

        self.assertGreaterEqual(oa_count, 4, "Corpus must include multiple PMC Open Access full-text verifications")

        excerpts_path = CACHE_DIR / "verified_excerpts.md"
        self.assertTrue(excerpts_path.exists(), "Missing verified_excerpts.md")
        self.assertGreater(len(excerpts_path.read_text(encoding="utf-8")), 1500)


if __name__ == "__main__":
    unittest.main()
