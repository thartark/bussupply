from rest_framework import viewsets, generics, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from django.db.models import Q, Avg, Count, Sum
from django.contrib.gis.geos import Point
from django.contrib.gis.db.models.functions import Distance
from django.contrib.gis.measure import D
from .models import (
    VendorStorefront, ProductCategory, Product, ProductComparison,
    SavedList, SavedListItem, VolumeDiscount
)
from .serializers import (
    VendorStorefrontSerializer, ProductCategorySerializer,
    ProductSerializer, ProductComparisonSerializer,
    SavedListSerializer, SavedListItemSerializer
)
from .filters import ProductFilter

class VendorStorefrontViewSet(viewsets.ModelViewSet):
    queryset = VendorStorefront.objects.all()
    serializer_class = VendorStorefrontSerializer
    lookup_field = 'store_url'
    
    @action(detail=True, methods=['get'])
    def products(self, request, store_url=None):
        storefront = self.get_object()
        products = Product.objects.filter(vendor=storefront.vendor, is_active=True)
        serializer = ProductSerializer(products, many=True)
        return Response(serializer.data)
    
    @action(detail=True, methods=['get'])
    def stats(self, request, store_url=None):
        storefront = self.get_object()
        stats = {
            'total_products': Product.objects.filter(vendor=storefront.vendor).count(),
            'active_products': Product.objects.filter(vendor=storefront.vendor, is_active=True).count(),
            'total_orders': storefront.total_orders,
            'average_rating': storefront.average_rating,
        }
        return Response(stats)

class ProductCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ProductCategory.objects.all()
    serializer_class = ProductCategorySerializer

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.filter(is_active=True)
    serializer_class = ProductSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_class = ProductFilter
    search_fields = ['name', 'description', 'sku', 'vendor__vendorstorefront__store_name']
    ordering_fields = ['price', 'created_at', 'name']
    ordering = ['-created_at']
    
    @action(detail=False, methods=['get'])
    def search_nearby(self, request):
        """Search products from vendors near a location"""
        lat = request.GET.get('lat')
        lng = request.GET.get('lng')
        radius_km = request.GET.get('radius', 10)
        
        if not lat or not lng:
            return Response({'error': 'Latitude and longitude required'}, 
                          status=status.HTTP_400_BAD_REQUEST)
        
        try:
            user_location = Point(float(lng), float(lat), srid=4326)
            
            # Find products from vendors within radius
            products = Product.objects.filter(
                is_active=True,
                vendor__vendorstorefront__locations__point__distance_lte=(
                    user_location, D(km=float(radius_km))
                )
            ).annotate(
                distance=Distance('vendor__vendorstorefront__locations__point', user_location)
            ).order_by('distance')
            
            serializer = self.get_serializer(products, many=True)
            return Response(serializer.data)
            
        except ValueError:
            return Response({'error': 'Invalid coordinates'}, 
                          status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=True, methods=['post'])
    def request_quote(self, request, pk=None):
        """Request a quote for bulk purchase"""
        product = self.get_object()
        quantity = request.data.get('quantity', 1)
        specifications = request.data.get('specifications', '')
        
        # Create quote request
        quote_data = {
            'product': product.id,
            'quantity': quantity,
            'specifications': specifications,
            'buyer': request.user.id,
            'vendor': product.vendor.id
        }
        
        # You would create a QuoteRequest object here
        # For now, return the quote data
        return Response({
            'message': 'Quote requested successfully',
            'quote_data': quote_data,
            'estimated_price': float(product.price) * quantity
        })
    
    @action(detail=True, methods=['get'])
    def volume_discounts(self, request, pk=None):
        """Get volume discounts for this product"""
        product = self.get_object()
        discounts = VolumeDiscount.objects.filter(product=product).order_by('min_quantity')
        data = []
        for discount in discounts:
            data.append({
                'min_quantity': discount.min_quantity,
                'max_quantity': discount.max_quantity,
                'discount_type': discount.discount_type,
                'discount_value': float(discount.discount_value),
                'calculated_price': self.calculate_discounted_price(product.price, discount)
            })
        return Response(data)
    
    def calculate_discounted_price(self, base_price, discount):
        if discount.discount_type == 'PERCENTAGE':
            return float(base_price) * (1 - float(discount.discount_value) / 100)
        elif discount.discount_type == 'FIXED':
            return max(0, float(base_price) - float(discount.discount_value))
        elif discount.discount_type == 'NEW_PRICE':
            return float(discount.discount_value)
        return float(base_price)

class ProductComparisonViewSet(viewsets.ModelViewSet):
    serializer_class = ProductComparisonSerializer
    
    def get_queryset(self):
        return ProductComparison.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
    
    @action(detail=True, methods=['post'])
    def add_product(self, request, pk=None):
        comparison = self.get_object()
        product_id = request.data.get('product_id')
        
        try:
            product = Product.objects.get(id=product_id, is_active=True)
            comparison.products.add(product)
            return Response({'message': 'Product added to comparison'})
        except Product.DoesNotExist:
            return Response({'error': 'Product not found'}, 
                          status=status.HTTP_404_NOT_FOUND)
    
    @action(detail=True, methods=['post'])
    def remove_product(self, request, pk=None):
        comparison = self.get_object()
        product_id = request.data.get('product_id')
        
        try:
            product = Product.objects.get(id=product_id)
            comparison.products.remove(product)
            return Response({'message': 'Product removed from comparison'})
        except Product.DoesNotExist:
            return Response({'error': 'Product not found'}, 
                          status=status.HTTP_404_NOT_FOUND)

class SavedListViewSet(viewsets.ModelViewSet):
    serializer_class = SavedListSerializer
    
    def get_queryset(self):
        return SavedList.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
    
    @action(detail=True, methods=['post'])
    def add_item(self, request, pk=None):
        saved_list = self.get_object()
        product_id = request.data.get('product_id')
        quantity = request.data.get('quantity', 1)
        notes = request.data.get('notes', '')
        
        try:
            product = Product.objects.get(id=product_id, is_active=True)
            
            # Check if item already exists in list
            item, created = SavedListItem.objects.get_or_create(
                saved_list=saved_list,
                product=product,
                defaults={'quantity': quantity, 'notes': notes}
            )
            
            if not created:
                item.quantity = quantity
                item.notes = notes
                item.save()
            
            return Response({'message': 'Item added to list'})
        except Product.DoesNotExist:
            return Response({'error': 'Product not found'}, 
                          status=status.HTTP_404_NOT_FOUND)
    
    @action(detail=True, methods=['post'])
    def convert_to_cart(self, request, pk=None):
        saved_list = self.get_object()
        items = saved_list.savedlistitem_set.all()
        
        # Here you would convert items to cart items
        # This is a placeholder implementation
        cart_items = []
        for item in items:
            cart_items.append({
                'product_id': item.product.id,
                'product_name': item.product.name,
                'quantity': item.quantity,
                'price': float(item.product.price)
            })
        
        return Response({
            'message': 'List converted to cart',
            'items': cart_items,
            'total_items': len(cart_items)
        })
