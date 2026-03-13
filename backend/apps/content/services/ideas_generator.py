class IdeasGenerator:
    """Service for generating content ideas based on keywords."""

    def generate(self, keyword: str) -> dict:
        """Generate content ideas for a keyword.

        Returns mock data matching realistic shapes.
        """
        return {
            "keyword": keyword,
            "total_ideas": 5,
            "ideas": [
                {
                    "title": f"Complete {keyword} Tutorial for Beginners (2026)",
                    "idea_type": "tutorial",
                    "estimated_views": 45000,
                    "difficulty": 35,
                    "reasoning": "High search volume with moderate competition.",
                },
                {
                    "title": f"Top 10 {keyword} Tips You Need to Know",
                    "idea_type": "listicle",
                    "estimated_views": 32000,
                    "difficulty": 25,
                    "reasoning": "Listicle format performs well for this topic.",
                },
                {
                    "title": f"Honest {keyword} Review - Is It Worth It?",
                    "idea_type": "review",
                    "estimated_views": 28000,
                    "difficulty": 30,
                    "reasoning": "Review content has high engagement rates.",
                },
                {
                    "title": f"{keyword} vs Alternatives - Which Is Best?",
                    "idea_type": "comparison",
                    "estimated_views": 38000,
                    "difficulty": 40,
                    "reasoning": "Comparison videos attract decision-stage viewers.",
                },
                {
                    "title": f"How to {keyword} in 5 Easy Steps",
                    "idea_type": "howto",
                    "estimated_views": 52000,
                    "difficulty": 20,
                    "reasoning": "How-to format captures search intent directly.",
                },
            ],
        }
