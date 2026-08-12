# from decimal import Decimal
# from django.db import transaction
# from django.utils import timezone

# from rest_framework import status
# from rest_framework.response import Response
# from rest_framework.views import APIView

# from apps.products.models import Product

# from .models import Order, OrderItem
# from .serializers import OrderSerializer


# class OrderListCreateAPIView(APIView):

#     def get(self, request):

#         orders = Order.objects.prefetch_related(
#             "items__product"
#         )

#         serializer = OrderSerializer(
#             orders,
#             many=True
#         )

#         return Response(serializer.data)

#     @transaction.atomic
#     def post(self, request):

#         items = request.data.get("items", [])

#         if not items:
#             return Response(
#                 {
#                     "detail": "Cart is empty."
#                 },
#                 status=status.HTTP_400_BAD_REQUEST,
#             )

#         payment_method = request.data.get(
#             "payment_method",
#             "cash"
#         )

#         discount = Decimal(
#             str(
#                 request.data.get(
#                     "discount",
#                     0
#                 )
#             )
#         )

#         subtotal = Decimal("0")

#         order_items = []

#         # ---------------------------------------
#         # Validate products and calculate subtotal
#         # ---------------------------------------

#         for item in items:

#             product_id = item.get("product")
#             quantity = int(item.get("quantity", 0))

#             if quantity <= 0:
#                 return Response(
#                     {
#                         "detail": "Invalid quantity."
#                     },
#                     status=status.HTTP_400_BAD_REQUEST,
#                 )

#             product = Product.objects.select_for_update().get(
#                 id=product_id
#             )

#             if product.stock_quantity < quantity:
#                 return Response(
#                     {
#                         "detail": (
#                             f"Not enough stock for "
#                             f"{product.name}."
#                         )
#                     },
#                     status=status.HTTP_400_BAD_REQUEST,
#                 )

#             price = product.selling_price

#             item_subtotal = (
#                 price * quantity
#             )

#             subtotal += item_subtotal

#             order_items.append({
#                 "product": product,
#                 "quantity": quantity,
#                 "price": price,
#                 "subtotal": item_subtotal,
#             })

#         # ---------------------------------------
#         # Tax
#         # ---------------------------------------

#         tax = (
#             (subtotal - discount)
#             * Decimal("0.05")
#         )

#         total = (
#             subtotal
#             - discount
#             + tax
#         )

#         # ---------------------------------------
#         # Order Number
#         # ---------------------------------------

#         order_number = (
#             "ORD-"
#             + timezone.now().strftime(
#                 "%Y%m%d%H%M%S%f"
#             )[:17]
#         )

#         # ---------------------------------------
#         # Create Order
#         # ---------------------------------------

#         order = Order.objects.create(
#             order_number=order_number,
#             subtotal=subtotal,
#             discount=discount,
#             tax=tax,
#             total=total,
#             payment_method=payment_method,
#             status="completed",
#         )

#         # ---------------------------------------
#         # Create Order Items
#         # ---------------------------------------

#         for item in order_items:

#             product = item["product"]
#             quantity = item["quantity"]

#             OrderItem.objects.create(
#                 order=order,
#                 product=product,
#                 quantity=quantity,
#                 price=item["price"],
#                 subtotal=item["subtotal"],
#             )

#             # Reduce stock
#             product.stock_quantity -= quantity

#             product.save(
#                 update_fields=[
#                     "stock_quantity",
#                     "updated_at",
#                 ]
#             )

#         serializer = OrderSerializer(order)

#         return Response(
#             serializer.data,
#             status=status.HTTP_201_CREATED,
#         )

from decimal import Decimal, InvalidOperation
from django.db import transaction, IntegrityError
from django.utils import timezone
from django.core.exceptions import FieldError, ObjectDoesNotExist

from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.products.models import Product
from .models import Order, OrderItem
from .serializers import OrderSerializer


class OrderListCreateAPIView(APIView):

    def get(self, request):
        orders = Order.objects.prefetch_related("items__product")
        serializer = OrderSerializer(orders, many=True)
        return Response(serializer.data)

    @transaction.atomic
    def post(self, request):
        items = request.data.get("items", [])

        if not items:
            return Response(
                {"detail": "Cart is empty."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        payment_method = request.data.get("payment_method", "cash")

        try:
            discount = Decimal(str(request.data.get("discount", 0)))
        except (ValueError, TypeError, InvalidOperation):
            discount = Decimal("0")

        subtotal = Decimal("0")
        order_items = []

        # ---------------------------------------
        # 1. Validate items & calculate totals
        # ---------------------------------------
        for item in items:
            product_id = item.get("product")

            if not product_id:
                return Response(
                    {"detail": "Product ID is missing for an item in cart."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            try:
                quantity = int(item.get("quantity", 0))
            except (ValueError, TypeError):
                return Response(
                    {"detail": "Invalid quantity format."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            if quantity <= 0:
                return Response(
                    {"detail": "Quantity must be greater than zero."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            # Fetch product safely
            try:
                product = Product.objects.select_for_update().get(id=product_id)
            except (ObjectDoesNotExist, ValueError):
                return Response(
                    {"detail": f"Product with ID '{product_id}' was not found."},
                    status=status.HTTP_404_NOT_FOUND,
                )

            if product.stock_quantity < quantity:
                return Response(
                    {"detail": f"Not enough stock for {product.name}. (Available: {product.stock_quantity})"},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            price = product.selling_price
            item_subtotal = price * Decimal(str(quantity))
            subtotal += item_subtotal

            order_items.append({
                "product": product,
                "quantity": quantity,
                "price": price,
                "subtotal": item_subtotal,
            })

        # ---------------------------------------
        # 2. Calculations
        # ---------------------------------------
        tax = (subtotal - discount) * Decimal("0.05")
        total = subtotal - discount + tax

        order_number = "ORD-" + timezone.now().strftime("%Y%m%d%H%M%S%f")[:14]

        # ---------------------------------------
        # 3. Create Order & Items
        # ---------------------------------------
        try:
            order = Order.objects.create(
                order_number=order_number,
                subtotal=subtotal,
                discount=discount,
                tax=tax,
                total=total,
                payment_method=payment_method,
                status="completed",
            )

            for item in order_items:
                product = item["product"]
                quantity = item["quantity"]

                OrderItem.objects.create(
                    order=order,
                    product=product,
                    quantity=quantity,
                    price=item["price"],
                    subtotal=item["subtotal"],
                )

                # Deduct stock
                product.stock_quantity -= quantity

                try:
                    product.save(update_fields=["stock_quantity"])
                except FieldError:
                    product.save()

        except IntegrityError as e:
            return Response(
                {"detail": f"Database integrity error: {str(e)}"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        serializer = OrderSerializer(order)
        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED,
        )