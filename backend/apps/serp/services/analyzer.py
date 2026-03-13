class SerpAnalyzer:
    """Service for analyzing YouTube SERP results."""

    def analyze(self, keyword: str) -> dict:
        """Analyze SERP results for a given keyword.

        Returns mock data matching realistic shapes.
        """
        return {
            "keyword": keyword,
            "total_results": 10,
            "avg_views": 185000,
            "avg_likes": 4200,
            "avg_comments": 320,
            "results": [
                {
                    "rank": 1,
                    "video_id": "abc123def45",
                    "title": f"Complete {keyword} Guide - Everything You Need to Know",
                    "channel_name": "TechMaster Pro",
                    "view_count": 520000,
                    "like_count": 12000,
                    "comment_count": 890,
                    "published_date": "2025-11-15T10:30:00Z",
                    "duration": "PT18M32S",
                    "subscriber_count": 2500000,
                },
                {
                    "rank": 2,
                    "video_id": "xyz789ghi12",
                    "title": f"{keyword} for Beginners - Step by Step",
                    "channel_name": "LearnDaily",
                    "view_count": 340000,
                    "like_count": 8500,
                    "comment_count": 620,
                    "published_date": "2026-01-08T14:00:00Z",
                    "duration": "PT12M15S",
                    "subscriber_count": 1200000,
                },
                {
                    "rank": 3,
                    "video_id": "mno456pqr78",
                    "title": f"Top 10 {keyword} Tips You Must Know",
                    "channel_name": "QuickTips",
                    "view_count": 185000,
                    "like_count": 4200,
                    "comment_count": 310,
                    "published_date": "2026-02-20T09:15:00Z",
                    "duration": "PT8M45S",
                    "subscriber_count": 750000,
                },
            ],
            "insights": {
                "avg_video_length_seconds": 790,
                "dominant_content_type": "tutorial",
                "opportunity_score": 68,
            },
        }
