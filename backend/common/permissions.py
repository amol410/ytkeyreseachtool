from rest_framework.permissions import BasePermission


class AllowAny(BasePermission):
    """Placeholder permission class that allows any access."""

    def has_permission(self, request, view):
        return True
