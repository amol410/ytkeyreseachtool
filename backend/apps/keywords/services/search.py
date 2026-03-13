class KeywordSearchService:
    """Service for searching keyword metrics."""

    def search(self, query: str) -> dict:
        """Search for a keyword and return its metrics.

        Returns mock data matching realistic shapes.
        """
        return {
            "keyword": query,
            "search_volume": 12500,
            "difficulty": 42,
            "cpc": 1.35,
            "competition": "medium",
            "trend_direction": "rising",
            "monthly_searches": [
                {"month": "2026-01", "volume": 11000},
                {"month": "2026-02", "volume": 11800},
                {"month": "2026-03", "volume": 12500},
            ],
            "related_keywords": [
                f"{query} tutorial",
                f"{query} for beginners",
                f"best {query}",
                f"how to {query}",
            ],
        }
