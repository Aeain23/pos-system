from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Category


@api_view(["GET"])
def category_list(request):
    categories = Category.objects.filter(
        is_active=True
    ).order_by("name")

    data = [
        {
            "id": category.id,
            "name": category.name,
            "is_active": category.is_active,
        }
        for category in categories
    ]

    return Response(data)