from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/keywords/', include('apps.keywords.urls')),
    path('api/v1/serp/', include('apps.serp.urls')),
    path('api/v1/competitors/', include('apps.competitors.urls')),
    path('api/v1/content/', include('apps.content.urls')),
]
