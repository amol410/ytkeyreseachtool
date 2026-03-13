class TrendService:
    """Service for retrieving trending keywords."""

    def get_trends(self, keyword: str) -> dict:
        """Get trend data for a keyword.

        Returns mock data matching realistic shapes.
        """
        return {
            "keyword": keyword,
            "trend_direction": "rising",
            "trend_score": 78,
            "period": "last_90_days",
            "data_points": [
                {"date": "2025-12-15", "interest": 45},
                {"date": "2026-01-15", "interest": 58},
                {"date": "2026-02-15", "interest": 72},
                {"date": "2026-03-13", "interest": 78},
            ],
            "related_rising": [
                {"keyword": f"{keyword} tutorial", "growth": "+250%"},
                {"keyword": f"{keyword} tips", "growth": "+180%"},
                {"keyword": f"{keyword} 2026", "growth": "+320%"},
            ],
            "seasonal_pattern": False,
            "peak_month": "March",
        }
