from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from .services.search import KeywordSearchService
from .services.suggestions import SuggestionService
from .services.difficulty import DifficultyService
from .services.trends import TrendService


class KeywordSearchView(APIView):
    """Search for a keyword and return its metrics."""

    def get(self, request):
        query = request.query_params.get("q")
        if not query:
            return Response(
                {"error": "Query parameter 'q' is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        service = KeywordSearchService()
        data = service.search(query)
        return Response(data)


class KeywordSuggestionsView(APIView):
    """Get keyword suggestions."""

    def get(self, request):
        query = request.query_params.get("q")
        if not query:
            return Response(
                {"error": "Query parameter 'q' is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        suggestion_type = request.query_params.get("type", "autocomplete")
        service = SuggestionService()
        data = service.get_suggestions(query, suggestion_type)
        return Response(data)


class KeywordDifficultyView(APIView):
    """Get difficulty breakdown for a keyword."""

    def get(self, request):
        query = request.query_params.get("q")
        if not query:
            return Response(
                {"error": "Query parameter 'q' is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        service = DifficultyService()
        data = service.calculate(query)
        return Response(data)


class TrendingKeywordsView(APIView):
    """Get trending keywords, optionally filtered by category."""

    def get(self, request):
        category = request.query_params.get("category", "general")
        service = TrendService()
        data = service.get_trends(category)
        return Response(data)
