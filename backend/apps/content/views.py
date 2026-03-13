from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from .services.ideas_generator import IdeasGenerator
from .services.clustering import KeywordClusterer


class ContentIdeasView(APIView):
    """Generate content ideas for a keyword."""

    def get(self, request):
        query = request.query_params.get("q")
        if not query:
            return Response(
                {"error": "Query parameter 'q' is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        generator = IdeasGenerator()
        data = generator.generate(query)
        return Response(data)


class KeywordClusterView(APIView):
    """Cluster a list of keywords into related groups."""

    def post(self, request):
        keywords_list = request.data.get("keywords", [])
        if not keywords_list or not isinstance(keywords_list, list):
            return Response(
                {"error": "A 'keywords' list is required in the request body."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        clusterer = KeywordClusterer()
        data = clusterer.cluster(keywords_list)
        return Response(data)
