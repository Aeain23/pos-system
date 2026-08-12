from django.contrib import admin
from .models import Product


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "name",
        "sku",
        "category",
        "selling_price",
        "stock_quantity",
        "is_active",
    )

    search_fields = (
        "name",
        "sku",
        "barcode",
    )

    list_filter = (
        "category",
        "is_active",
    )