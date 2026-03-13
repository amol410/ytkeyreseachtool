from django.urls import path

from .views import SerpAnalysisView

app_name = "serp"

urlpatterns = [
    path("analyze/", SerpAnalysisView.as_view(), name="analyze"),
]
