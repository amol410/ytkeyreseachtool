from celery import shared_task


@shared_task
def fetch_keyword_data(keyword_text: str) -> dict:
    """Fetch keyword data from external APIs.

    Placeholder task - will be implemented with actual API calls.
    """
    return {
        "keyword": keyword_text,
        "status": "fetched",
        "search_volume": 0,
        "difficulty": 0,
    }


@shared_task
def update_trending_cache() -> dict:
    """Update the trending keywords cache.

    Placeholder periodic task - will be scheduled via Celery Beat.
    """
    return {
        "status": "updated",
        "keywords_updated": 0,
    }
