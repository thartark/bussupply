from rest_framework import serializers
from django.contrib.auth.models import User
from .models import (
    VendorStorefront, ProductCategory, Product, ProductImage,
    ProductAttribute, VolumeDiscount, ProductComparison, SavedList,
    SavedListItem
)

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']

class VendorStorefrontSerializer(serializers.ModelSerializer):
    vendor = UserSerializer(read_only=True)
    average_rating = serializers.FloatField(read_only=True)
    total_orders = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = VendorStorefront
        fields = '__all__'
        read_only_fields = ['store_url', 'verified']

class ProductCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductCategory
        fields = '__all__'

class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = '__all__'

class ProductAttributeSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductAttribute
        fields = '__all__'

class VolumeDiscountSerializer(serializers.ModelSerializer):
    class Meta:
        model = VolumeDiscount
        fields = '__all__'

class ProductSerializer(serializers.ModelSerializer):
    vendor = UserSerializer(read_only=True)
    category = ProductCategorySerializer(read_only=True)
    images = ProductImageSerializer(many=True, read_only=True)
    attributes = ProductAttributeSerializer(many=True, read_only=True)
    volume_discounts = VolumeDiscountSerializer(many=True, read_only=True)
    
    # Calculated fields
    in_stock = serializers.BooleanField(read_only=True)
    low_stock = serializers.BooleanField(read_only=True)
    discount_percentage = serializers.FloatField(read_only=True)
    
    class Meta:
        model = Product
        fields = '__all__'
        read_only_fields = ['slug', 'created_at', 'updated_at']

class ProductComparisonSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    products = ProductSerializer(many=True, read_only=True)
    
    class Meta:
        model = ProductComparison
        fields = '__all__'

class SavedListItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    
    class Meta:
        model = SavedListItem
        fields = '__all__'

class SavedListSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    items = SavedListItemSerializer(many=True, read_only=True, source='savedlistitem_set')
    
    class Meta:
        model = SavedList
        fields = '__all__'
