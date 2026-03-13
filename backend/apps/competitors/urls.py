from django.urls import path

from .views import ChannelAnalysisView, CompetitorListView

app_name = "competitors"

urlpatterns = [
    path("channel/", ChannelAnalysisView.as_view(), name="channel-analysis"),
    path("list/", CompetitorListView.as_view(), name="competitor-list"),
]
