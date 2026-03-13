from typing import List


class KeywordClusterer:
    """Service for clustering related keywords."""

    def cluster(self, keywords_list: List[str]) -> dict:
        """Cluster a list of keywords into related groups.

        Returns mock data matching realistic shapes.
        """
        # Create mock clusters from the input keywords
        clusters = []
        chunk_size = max(1, len(keywords_list) // 3)

        for i in range(0, len(keywords_list), chunk_size):
            chunk = keywords_list[i : i + chunk_size]
            if chunk:
                clusters.append(
                    {
                        "name": f"Cluster: {chunk[0]}",
                        "keywords": chunk,
                        "aggregate_volume": len(chunk) * 5000,
                        "avg_difficulty": 35.0 + (i * 5),
                    }
                )

        if not clusters:
            clusters = [
                {
                    "name": "Default Cluster",
                    "keywords": keywords_list,
                    "aggregate_volume": 15000,
                    "avg_difficulty": 40.0,
                }
            ]

        return {
            "total_keywords": len(keywords_list),
            "total_clusters": len(clusters),
            "clusters": clusters,
        }
