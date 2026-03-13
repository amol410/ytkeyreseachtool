class DifficultyService:
    """Service for calculating keyword difficulty."""

    def calculate(self, keyword: str) -> dict:
        """Calculate difficulty breakdown for a keyword.

        Returns mock data matching realistic shapes.
        """
        return {
            "keyword": keyword,
            "overall_difficulty": 45,
            "breakdown": {
                "competition_level": "medium",
                "top_results_authority": 62,
                "content_quality_needed": 70,
                "backlinks_needed": 35,
                "estimated_time_to_rank_days": 90,
            },
            "top_competitors": [
                {
                    "channel": "TechChannel Pro",
                    "subscribers": 1500000,
                    "video_views": 250000,
                    "authority_score": 85,
                },
                {
                    "channel": "Learn With Me",
                    "subscribers": 800000,
                    "video_views": 180000,
                    "authority_score": 72,
                },
                {
                    "channel": "Quick Tips",
                    "subscribers": 450000,
                    "video_views": 95000,
                    "authority_score": 58,
                },
            ],
            "recommendation": "Medium difficulty. Focus on long-form, high-quality content to compete.",
        }
