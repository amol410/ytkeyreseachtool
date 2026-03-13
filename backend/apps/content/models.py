from django.db import models


class ContentIdea(models.Model):
    IDEA_TYPE_CHOICES = [
        ("tutorial", "Tutorial"),
        ("listicle", "Listicle"),
        ("review", "Review"),
        ("comparison", "Comparison"),
        ("howto", "How-To"),
    ]

    keyword = models.ForeignKey(
        "keywords.Keyword", on_delete=models.CASCADE, related_name="content_ideas"
    )
    title = models.CharField(max_length=500)
    idea_type = models.CharField(
        max_length=20, choices=IDEA_TYPE_CHOICES, default="tutorial"
    )
    estimated_views = models.IntegerField(default=0)
    difficulty = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        app_label = "content"

    def __str__(self):
        return self.title


class KeywordCluster(models.Model):
    name = models.CharField(max_length=255)
    keywords = models.ManyToManyField(
        "keywords.Keyword", related_name="clusters", blank=True
    )
    aggregate_volume = models.IntegerField(default=0)
    avg_difficulty = models.FloatField(default=0.0)

    class Meta:
        app_label = "content"

    def __str__(self):
        return self.name
