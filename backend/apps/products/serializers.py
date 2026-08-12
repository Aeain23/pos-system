from rest_framework import serializers
from .models import Product


class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(
        source="category.name",
        read_only=True
    )

    class Meta:
        model = Product
        fields = [
            "id",
            "name",
            "sku",
            "barcode",
            "purchase_price",
            "selling_price",
            "category",
            "category_name",
            "stock_quantity",
            "low_stock_threshold",
            "is_active",
            "created_at",
            "updated_at",
        ]