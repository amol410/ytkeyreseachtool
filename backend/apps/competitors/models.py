from django.db import models


class Channel(models.Model):
    channel_id = models.CharField(max_length=100, unique=True)
    name = models.CharField(max_length=255)
    subscriber_count = models.BigIntegerField(default=0)
    total_videos = models.IntegerField(default=0)
    avg_views = models.BigIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        app_label = "competitors"

    def __str__(self):
        return self.name


class ChannelKeyword(models.Model):
    channel = models.ForeignKey(
        Channel, on_delete=models.CASCADE, related_name="channel_keywords"
    )
    keyword = models.ForeignKey(
        "keywords.Keyword", on_delete=models.CASCADE, related_name="channel_keywords"
    )
    rank = models.IntegerField(default=0)
    estimated_views = models.BigIntegerField(default=0)

    class Meta:
        app_label = "competitors"

    def __str__(self):
        return f"{self.channel.name} - {self.keyword.text}"
