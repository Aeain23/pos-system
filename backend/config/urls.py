from django.contrib import admin
from django.urls import include, path


urlpatterns = [
    path("admin/", admin.site.urls),

    # Authentication
    path(
        "api/v1/auth/",
        include("apps.users.urls"),
    ),

    # Products
    path(
        "api/v1/products/",
        include("apps.products.urls"),
    ),

    # Categories
    path(
        "api/v1/categories/",
        include("apps.categories.urls"),
    ),

    # Customers
    path(
        "api/v1/customers/",
        include("apps.customers.urls"),
    ),

    # Orders
    path(
        "api/v1/orders/",
        include("apps.orders.urls"),
    ),

    # Inventory
    path(
        "api/v1/inventory/",
        include("apps.inventory.urls"),
    ),

    # Reports
    path(
        "api/v1/reports/",
        include("apps.reports.urls"),
    ),
]