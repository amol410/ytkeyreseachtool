from rest_framework import serializers

from .models import SerpResult


class SerpResultSerializer(serializers.ModelSerializer):
    class Meta:
        model = SerpResult
        fields = [
            "id",
            "keyword",
            "rank",
            "video_id",
            "title",
            "channel_name",
            "view_count",
            "like_count",
            "comment_count",
            "published_date",
            "duration",
            "subscriber_count",
            "fetched_at",
        ]
