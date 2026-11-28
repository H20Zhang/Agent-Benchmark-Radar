import importlib.util
from pathlib import Path
import unittest
from unittest.mock import patch
from urllib.error import HTTPError, URLError

ROOT = Path(__file__).resolve().parents[1]


def _load_updater():
    path = ROOT / "scripts" / "update_citations.py"
    spec = importlib.util.spec_from_file_location("citation_updater", path)
    module = importlib.util.module_from_spec(spec)
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


class CitationRefreshResilienceTest(unittest.TestCase):
    def test_confirmed_citation_survives_transient_lookup_miss(self):
        updater = _load_updater()
        record = {
            "id": "example",
            "artifacts": {"paper": "https://aclanthology.org/2026.acl-long.1/"},
            "citations": {
                "count": 6,
                "source": "semantic-scholar",
                "updated_at": "2026-08-24",
                "status": "ok",
                "paper_id": "confirmed-paper-id",
                "url": "https://www.semanticscholar.org/paper/confirmed-paper-id",
            },
        }
        before = dict(record["citations"])
        with patch.object(updater, "_request_json", return_value=[None]), patch.object(
            updater, "_s2_title_fallback", return_value=None
        ):
            changed = updater._refresh_citations([record], "2026-08-25")
        self.assertFalse(changed)
        self.assertEqual(before, record["citations"])

    def test_s2_rate_limit_falls_back_to_openalex(self):
        updater = _load_updater()
        records = [
            {
                "id": "arxiv-bench",
                "artifacts": {"preprint": "https://arxiv.org/abs/2609.32574v1"},
                "citations": {},
            },
            {
                "id": "acl-bench",
                "artifacts": {"paper": "https://aclanthology.org/2026.acl-long.370/"},
                "citations": {},
            },
            {
                "id": "doi-bench",
                "artifacts": {"paper": "https://doi.org/10.1145/3600000.3600001"},
                "citations": {},
            },
        ]
        seen_urls: list[str] = []

        def fake_request(url: str, *, payload=None):
            seen_urls.append(url)
            if "semanticscholar.org" in url:
                raise HTTPError(url, 429, "Rate limited", {}, None)
            if "api.openalex.org/works" in url:
                return {
                    "results": [
                        {
                            "id": "https://openalex.org/W4401234567",
                            "doi": "https://doi.org/10.48550/arXiv.2609.32574",
                            "cited_by_count": 19,
                            "title": "ArXiv Bench",
                        },
                        {
                            "id": "https://openalex.org/W4401234568",
                            "doi": "https://doi.org/10.18653/v1/2026.acl-long.370",
                            "cited_by_count": 7,
                            "title": "ACL Bench",
                        },
                        {
                            "id": "https://openalex.org/W4401234569",
                            "doi": "https://doi.org/10.1145/3600000.3600001",
                            "cited_by_count": 0,
                            "title": "DOI Bench",
                        },
                    ]
                }
            raise AssertionError(f"unexpected URL {url}")

        with patch.object(updater, "_request_json", side_effect=fake_request):
            changed = updater._refresh_citations(records, "2026-11-28")

        self.assertTrue(changed)
        self.assertEqual(
            {
                "count": 19,
                "source": "openalex",
                "updated_at": "2026-11-28",
                "status": "ok",
                "paper_id": "W4401234567",
                "url": "https://openalex.org/W4401234567",
            },
            records[0]["citations"],
        )
        self.assertEqual(
            {
                "count": 7,
                "source": "openalex",
                "updated_at": "2026-11-28",
                "status": "ok",
                "paper_id": "W4401234568",
                "url": "https://openalex.org/W4401234568",
            },
            records[1]["citations"],
        )
        self.assertEqual(
            {
                "count": 0,
                "source": "openalex",
                "updated_at": "2026-11-28",
                "status": "ok",
                "paper_id": "W4401234569",
                "url": "https://openalex.org/W4401234569",
            },
            records[2]["citations"],
        )
        self.assertTrue(any("mailto=" in url for url in seen_urls if "openalex.org" in url))

    def test_s2_unmatched_record_resolved_by_openalex_fallback(self):
        updater = _load_updater()
        record = {
            "id": "unmatched-in-s2",
            "artifacts": {"paper": "https://arxiv.org/abs/2605.12345v2"},
            "citations": {
                "count": None,
                "source": "semantic-scholar",
                "updated_at": "2026-10-01",
                "status": "unmatched",
                "paper_id": None,
                "url": None,
            },
        }

        def fake_request(url: str, *, payload=None):
            if "semanticscholar.org" in url:
                return [None]
            if "api.openalex.org/works" in url:
                return {
                    "results": [
                        {
                            "id": "https://openalex.org/W4499000001",
                            "doi": "https://doi.org/10.48550/arxiv.2605.12345",
                            "cited_by_count": 14,
                            "title": "Unmatched in S2",
                        }
                    ]
                }
            raise AssertionError(f"unexpected URL {url}")

        with patch.object(updater, "_request_json", side_effect=fake_request), patch.object(
            updater, "_s2_title_fallback", return_value=None
        ):
            changed = updater._refresh_citations([record], "2026-11-28")

        self.assertTrue(changed)
        self.assertEqual(
            {
                "count": 14,
                "source": "openalex",
                "updated_at": "2026-11-28",
                "status": "ok",
                "paper_id": "W4499000001",
                "url": "https://openalex.org/W4499000001",
            },
            record["citations"],
        )

    def test_both_s2_and_openalex_miss_preserves_verified_cache(self):
        updater = _load_updater()
        record = {
            "id": "cached-record",
            "artifacts": {"paper": "https://arxiv.org/abs/2501.00001"},
            "citations": {
                "count": 42,
                "source": "semantic-scholar",
                "updated_at": "2026-09-01",
                "status": "ok",
                "paper_id": "abc123",
                "url": "https://www.semanticscholar.org/paper/abc123",
            },
        }
        before = dict(record["citations"])

        def fake_request(url: str, *, payload=None):
            if "semanticscholar.org" in url:
                return [None]
            if "api.openalex.org/works" in url:
                return {"results": []}
            raise AssertionError(f"unexpected URL {url}")

        with patch.object(updater, "_request_json", side_effect=fake_request), patch.object(
            updater, "_s2_title_fallback", return_value=None
        ):
            changed = updater._refresh_citations([record], "2026-11-28")

        self.assertFalse(changed)
        self.assertEqual(before, record["citations"])

    def test_both_providers_unavailable_raises(self):
        updater = _load_updater()
        record = {
            "id": "dual-outage",
            "artifacts": {"paper": "https://arxiv.org/abs/2609.32574"},
            "citations": {},
        }

        def fake_request(url: str, *, payload=None):
            if "semanticscholar.org" in url:
                raise HTTPError(url, 429, "Rate limited", {}, None)
            if "api.openalex.org/works" in url:
                raise URLError("network down")
            raise AssertionError(f"unexpected URL {url}")

        with patch.object(updater, "_request_json", side_effect=fake_request):
            with self.assertRaises(URLError):
                updater._refresh_citations([record], "2026-11-28")

    def test_batch_chunking_for_s2_and_openalex(self):
        updater = _load_updater()
        records = [
            {
                "id": f"bench-{idx}",
                "artifacts": {"paper": f"https://arxiv.org/abs/2601.{idx:05d}"},
                "citations": {},
            }
            for idx in range(105)
        ]
        s2_chunk_sizes: list[int] = []
        oa_urls: list[str] = []

        def fake_s2_request(url: str, *, payload=None):
            s2_chunk_sizes.append(len(payload["ids"]))
            return [
                {
                    "paperId": f"s2-{ext}",
                    "citationCount": 3,
                    "url": f"https://www.semanticscholar.org/paper/s2-{ext}",
                }
                for ext in payload["ids"]
            ]

        with patch.object(updater, "_request_json", side_effect=fake_s2_request):
            changed = updater._refresh_citations(records, "2026-11-28", source="s2")
        self.assertTrue(changed)
        self.assertEqual([100, 5], s2_chunk_sizes)

        def fake_oa_request(url: str, *, payload=None):
            oa_urls.append(url)
            return {"results": []}

        with patch.object(updater, "_request_json", side_effect=fake_oa_request), patch.object(
            updater.time, "sleep"
        ):
            updater._refresh_citations(records, "2026-11-28", source="openalex")
        # 105 DOIs -> chunks of 40, 40, 25
        self.assertEqual(3, len(oa_urls))


if __name__ == "__main__":
    unittest.main()
