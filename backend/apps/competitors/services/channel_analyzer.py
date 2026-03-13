class ChannelAnalyzer:
    """Service for analyzing YouTube channels and finding competitors."""

    def analyze(self, channel_url: str) -> dict:
        """Analyze a YouTube channel.

        Returns mock data matching realistic shapes.
        """
        return {
            "channel_url": channel_url,
            "channel_id": "UC_mock_channel_id",
            "name": "Example Channel",
            "subscriber_count": 1250000,
            "total_videos": 342,
            "avg_views": 85000,
            "top_keywords": [
                {"keyword": "python tutorial", "rank": 3, "estimated_views": 120000},
                {"keyword": "web development", "rank": 7, "estimated_views": 65000},
                {"keyword": "coding tips", "rank": 5, "estimated_views": 88000},
            ],
            "upload_frequency": "3 videos/week",
            "avg_video_length_minutes": 14.5,
            "engagement_rate": 4.2,
            "growth_rate_monthly": 2.8,
        }

    def get_competitors(self, keyword: str) -> dict:
        """Find competing channels for a keyword.

        Returns mock data matching realistic shapes.
        """
        return {
            "keyword": keyword,
            "total_competitors": 3,
            "competitors": [
                {
                    "channel_id": "UC_competitor_1",
                    "name": "TechPro Academy",
                    "subscriber_count": 2100000,
                    "total_videos": 520,
                    "avg_views": 145000,
                    "keyword_rank": 1,
                    "estimated_views_for_keyword": 320000,
                },
                {
                    "channel_id": "UC_competitor_2",
                    "name": "Code With Sarah",
                    "subscriber_count": 890000,
                    "total_videos": 215,
                    "avg_views": 72000,
                    "keyword_rank": 2,
                    "estimated_views_for_keyword": 185000,
                },
                {
                    "channel_id": "UC_competitor_3",
                    "name": "DevInsights",
                    "subscriber_count": 560000,
                    "total_videos": 180,
                    "avg_views": 48000,
                    "keyword_rank": 4,
                    "estimated_views_for_keyword": 95000,
                },
            ],
        }
