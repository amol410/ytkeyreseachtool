from django.urls import path

from .views import ContentIdeasView, KeywordClusterView

app_name = "content"

urlpatterns = [
    path("ideas/", ContentIdeasView.as_view(), name="ideas"),
    path("clusters/", KeywordClusterView.as_view(), name="clusters"),
]
