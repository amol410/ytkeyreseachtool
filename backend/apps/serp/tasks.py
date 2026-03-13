from celery import shared_task


@shared_task
def fetch_serp_results(keyword_text: str) -> dict:
    """Fetch SERP results for a keyword.

    Placeholder task.
    """
    return {
        "keyword": keyword_text,
        "status": "fetched",
        "results_count": 0,
    }
