from rest_framework import serializers

from .models import Channel, ChannelKeyword


class ChannelSerializer(serializers.ModelSerializer):
    class Meta:
        model = Channel
        fields = [
            "id",
            "channel_id",
            "name",
            "subscriber_count",
            "total_videos",
            "avg_views",
            "created_at",
        ]


class ChannelKeywordSerializer(serializers.ModelSerializer):
    channel = ChannelSerializer(read_only=True)

    class Meta:
        model = ChannelKeyword
        fields = ["id", "channel", "keyword", "rank", "estimated_views"]
