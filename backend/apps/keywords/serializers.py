from rest_framework import serializers

from .models import Keyword, KeywordSearch, KeywordSuggestion


class KeywordSerializer(serializers.ModelSerializer):
    class Meta:
        model = Keyword
        fields = [
            "id",
            "text",
            "search_volume",
            "difficulty",
            "cpc",
            "competition",
            "trend_direction",
            "created_at",
            "updated_at",
        ]


class KeywordSearchSerializer(serializers.ModelSerializer):
    keyword = KeywordSerializer(read_only=True)

    class Meta:
        model = KeywordSearch
        fields = ["id", "keyword", "session_id", "searched_at"]


class KeywordSuggestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = KeywordSuggestion
        fields = [
            "id",
            "parent_keyword",
            "text",
            "suggestion_type",
            "search_volume",
            "difficulty",
            "cpc",
        ]
