from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from .services.analyzer import SerpAnalyzer


class SerpAnalysisView(APIView):
    """Analyze YouTube SERP results for a keyword."""

    def get(self, request):
        query = request.query_params.get("q")
        if not query:
            return Response(
                {"error": "Query parameter 'q' is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        analyzer = SerpAnalyzer()
        data = analyzer.analyze(query)
        return Response(data)
