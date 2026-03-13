from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from .services.channel_analyzer import ChannelAnalyzer


class ChannelAnalysisView(APIView):
    """Analyze a YouTube channel."""

    def get(self, request):
        url = request.query_params.get("url")
        if not url:
            return Response(
                {"error": "Query parameter 'url' is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        analyzer = ChannelAnalyzer()
        data = analyzer.analyze(url)
        return Response(data)


class CompetitorListView(APIView):
    """List competitors for a keyword."""

    def get(self, request):
        query = request.query_params.get("q")
        if not query:
            return Response(
                {"error": "Query parameter 'q' is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        analyzer = ChannelAnalyzer()
        data = analyzer.get_competitors(query)
        return Response(data)
