from celery import shared_task


@shared_task
def analyze_channel(channel_url: str) -> dict:
    """Analyze a YouTube channel.

    Placeholder task.
    """
    return {
        "channel_url": channel_url,
        "status": "analyzed",
    }
