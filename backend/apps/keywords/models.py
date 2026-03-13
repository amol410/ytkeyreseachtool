from django.db import models


class Keyword(models.Model):
    COMPETITION_CHOICES = [
        ("low", "Low"),
        ("medium", "Medium"),
        ("high", "High"),
    ]

    TREND_DIRECTION_CHOICES = [
        ("rising", "Rising"),
        ("falling", "Falling"),
        ("stable", "Stable"),
    ]

    text = models.CharField(max_length=255, unique=True, db_index=True)
    search_volume = models.IntegerField(default=0)
    difficulty = models.IntegerField(default=0, help_text="0-100")
    cpc = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    competition = models.CharField(
        max_length=10, choices=COMPETITION_CHOICES, default="low"
    )
    trend_direction = models.CharField(
        max_length=10, choices=TREND_DIRECTION_CHOICES, default="stable"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        app_label = "keywords"

    def __str__(self):
        return self.text


class KeywordSearch(models.Model):
    keyword = models.ForeignKey(
        Keyword, on_delete=models.CASCADE, related_name="searches"
    )
    session_id = models.CharField(max_length=255)
    searched_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        app_label = "keywords"

    def __str__(self):
        return f"{self.keyword.text} - {self.session_id}"


class KeywordSuggestion(models.Model):
    SUGGESTION_TYPE_CHOICES = [
        ("autocomplete", "Autocomplete"),
        ("question", "Question"),
        ("longtail", "Long Tail"),
        ("lsi", "LSI"),
        ("trending", "Trending"),
    ]

    parent_keyword = models.ForeignKey(
        Keyword, on_delete=models.CASCADE, related_name="suggestions"
    )
    text = models.CharField(max_length=500)
    suggestion_type = models.CharField(
        max_length=20, choices=SUGGESTION_TYPE_CHOICES, default="autocomplete"
    )
    search_volume = models.IntegerField(default=0)
    difficulty = models.IntegerField(default=0)
    cpc = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)

    class Meta:
        app_label = "keywords"

    def __str__(self):
        return f"{self.text} ({self.suggestion_type})"
