from celery import shared_task


@shared_task
def generate_content_ideas(keyword_text: str) -> dict:
    """Generate content ideas for a keyword.

    Placeholder task.
    """
    return {
        "keyword": keyword_text,
        "status": "generated",
        "ideas_count": 0,
    }
