import django_filters
from django.db.models import Q
from .models import Product

class ProductFilter(django_filters.FilterSet):
    category = django_filters.CharFilter(field_name='category__slug')
    category_name = django_filters.CharFilter(field_name='category__name', lookup_expr='icontains')
    vendor = django_filters.CharFilter(field_name='vendor__vendorstorefront__store_url')
    vendor_name = django_filters.CharFilter(field_name='vendor__vendorstorefront__store_name', lookup_expr='icontains')
    
    min_price = django_filters.NumberFilter(field_name='price', lookup_expr='gte')
    max_price = django_filters.NumberFilter(field_name='price', lookup_expr='lte')
    
    in_stock = django_filters.BooleanFilter(method='filter_in_stock')
    on_sale = django_filters.BooleanFilter(method='filter_on_sale')
    
    rating = django_filters.NumberFilter(method='filter_by_rating')
    
    search = django_filters.CharFilter(method='filter_search')
    
    class Meta:
        model = Product
        fields = ['category', 'vendor', 'min_price', 'max_price']
    
    def filter_in_stock(self, queryset, name, value):
        if value is True:
            return queryset.filter(quantity__gt=0)
        elif value is False:
            return queryset.filter(quantity=0)
        return queryset
    
    def filter_on_sale(self, queryset, name, value):
        if value is True:
            return queryset.filter(compare_price__gt=0)
        return queryset
    
    def filter_by_rating(self, queryset, name, value):
        if value:
            # This would need a proper rating system implementation
            # For now, filter by vendors with average rating >= value
            return queryset.filter(
                vendor__reviews_received__rating__gte=value
            ).distinct()
        return queryset
    
    def filter_search(self, queryset, name, value):
        if value:
            return queryset.filter(
                Q(name__icontains=value) |
                Q(description__icontains=value) |
                Q(sku__icontains=value) |
                Q(vendor__vendorstorefront__store_name__icontains=value) |
                Q(category__name__icontains=value)
            ).distinct()
        return queryset
