class SuggestionService:
    """Service for generating keyword suggestions."""

    def get_suggestions(self, query: str, suggestion_type: str = "autocomplete") -> dict:
        """Get keyword suggestions based on query and type.

        Returns mock data matching realistic shapes.
        """
        suggestion_map = {
            "autocomplete": [
                {"text": f"{query} tutorial", "search_volume": 8200, "difficulty": 35, "cpc": 0.95},
                {"text": f"{query} for beginners", "search_volume": 6800, "difficulty": 28, "cpc": 0.72},
                {"text": f"{query} tips", "search_volume": 4500, "difficulty": 32, "cpc": 0.88},
            ],
            "question": [
                {"text": f"what is {query}", "search_volume": 5400, "difficulty": 22, "cpc": 0.55},
                {"text": f"how to use {query}", "search_volume": 4200, "difficulty": 30, "cpc": 0.68},
                {"text": f"why is {query} important", "search_volume": 2100, "difficulty": 18, "cpc": 0.42},
            ],
            "longtail": [
                {"text": f"{query} step by step guide", "search_volume": 1200, "difficulty": 15, "cpc": 1.10},
                {"text": f"best {query} strategies 2026", "search_volume": 900, "difficulty": 20, "cpc": 1.25},
                {"text": f"{query} complete walkthrough", "search_volume": 750, "difficulty": 12, "cpc": 0.98},
            ],
            "lsi": [
                {"text": f"{query} optimization", "search_volume": 3200, "difficulty": 40, "cpc": 1.50},
                {"text": f"{query} analysis", "search_volume": 2800, "difficulty": 38, "cpc": 1.35},
                {"text": f"{query} metrics", "search_volume": 1900, "difficulty": 33, "cpc": 1.20},
            ],
            "trending": [
                {"text": f"{query} 2026", "search_volume": 15000, "difficulty": 55, "cpc": 1.80},
                {"text": f"{query} AI", "search_volume": 22000, "difficulty": 60, "cpc": 2.10},
                {"text": f"{query} trends", "search_volume": 9500, "difficulty": 45, "cpc": 1.45},
            ],
        }

        suggestions = suggestion_map.get(suggestion_type, suggestion_map["autocomplete"])

        return {
            "query": query,
            "suggestion_type": suggestion_type,
            "count": len(suggestions),
            "suggestions": suggestions,
        }
