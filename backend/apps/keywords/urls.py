from django.urls import path

from .views import (
    KeywordSearchView,
    KeywordSuggestionsView,
    KeywordDifficultyView,
    TrendingKeywordsView,
)

app_name = "keywords"

urlpatterns = [
    path("search/", KeywordSearchView.as_view(), name="search"),
    path("suggestions/", KeywordSuggestionsView.as_view(), name="suggestions"),
    path("difficulty/", KeywordDifficultyView.as_view(), name="difficulty"),
    path("trending/", TrendingKeywordsView.as_view(), name="trending"),
]
