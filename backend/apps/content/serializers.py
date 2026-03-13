from rest_framework import serializers

from .models import ContentIdea, KeywordCluster


class ContentIdeaSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContentIdea
        fields = [
            "id",
            "keyword",
            "title",
            "idea_type",
            "estimated_views",
            "difficulty",
            "created_at",
        ]


class KeywordClusterSerializer(serializers.ModelSerializer):
    class Meta:
        model = KeywordCluster
        fields = ["id", "name", "keywords", "aggregate_volume", "avg_difficulty"]
