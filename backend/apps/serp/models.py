from django.db import models


class SerpResult(models.Model):
    keyword = models.ForeignKey(
        "keywords.Keyword", on_delete=models.CASCADE, related_name="serp_results"
    )
    rank = models.IntegerField()
    video_id = models.CharField(max_length=50)
    title = models.CharField(max_length=500)
    channel_name = models.CharField(max_length=255)
    view_count = models.BigIntegerField(default=0)
    like_count = models.IntegerField(default=0)
    comment_count = models.IntegerField(default=0)
    published_date = models.DateTimeField(null=True, blank=True)
    duration = models.CharField(max_length=20, blank=True, default="")
    subscriber_count = models.BigIntegerField(default=0)
    fetched_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        app_label = "serp"
        ordering = ["rank"]

    def __str__(self):
        return f"#{self.rank} - {self.title}"
