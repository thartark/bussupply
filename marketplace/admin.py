from django.contrib import admin
from django.utils.html import format_html
from .models import (
    VendorStorefront, ProductCategory, Product, ProductImage,
    ProductAttribute, VolumeDiscount, ProductComparison, SavedList
)

@admin.register(VendorStorefront)
class VendorStorefrontAdmin(admin.ModelAdmin):
    list_display = ['store_name', 'vendor', 'verified', 'contact_email', 'contact_phone']
    list_filter = ['verified', 'country']
    search_fields = ['store_name', 'vendor__username', 'vendor__email']
    readonly_fields = ['store_url']
    fieldsets = (
        ('Basic Information', {
            'fields': ('vendor', 'store_name', 'store_url', 'description')
        }),
        ('Contact Information', {
            'fields': ('contact_email', 'contact_phone', 'business_hours')
        }),
        ('Media', {
            'fields': ('logo', 'banner_image')
        }),
        ('Verification', {
            'fields': ('verified', 'tax_id', 'years_in_business')
        }),
        ('Social Media', {
            'fields': ('social_links',)
        }),
    )

@admin.register(ProductCategory)
class ProductCategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'parent', 'product_count']
    list_filter = ['parent']
    search_fields = ['name', 'slug']
    prepopulated_fields = {'slug': ('name',)}
    
    def product_count(self, obj):
        return obj.product_set.count()
    product_count.short_description = 'Products'

class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1
    readonly_fields = ['image_preview']
    
    def image_preview(self, obj):
        if obj.image:
            return format_html('<img src="{}" height="50" />', obj.image.url)
        return "-"
    image_preview.short_description = 'Preview'

class ProductAttributeInline(admin.TabularInline):
    model = ProductAttribute
    extra = 1

class VolumeDiscountInline(admin.TabularInline):
    model = VolumeDiscount
    extra = 1

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ['name', 'vendor', 'category', 'price', 'quantity', 'in_stock', 'is_active']
    list_filter = ['is_active', 'category', 'vendor', 'requires_shipping']
    search_fields = ['name', 'sku', 'description', 'vendor__username']
    readonly_fields = ['slug', 'created_at', 'updated_at']
    prepopulated_fields = {'slug': ('name',)}
    inlines = [ProductImageInline, ProductAttributeInline, VolumeDiscountInline]
    fieldsets = (
        ('Basic Information', {
            'fields': ('vendor', 'name', 'slug', 'description', 'category')
        }),
        ('Pricing', {
            'fields': ('price', 'compare_price', 'cost_price')
        }),
        ('Inventory', {
            'fields': ('sku', 'barcode', 'quantity', 'low_stock_threshold')
        }),
        ('Shipping & Details', {
            'fields': ('weight', 'dimensions', 'requires_shipping', 'is_digital', 'tax_category')
        }),
        ('Status', {
            'fields': ('is_active', 'created_at', 'updated_at')
        }),
    )
    
    def in_stock(self, obj):
        return obj.in_stock
    in_stock.boolean = True
    in_stock.short_description = 'In Stock'

@admin.register(ProductComparison)
class ProductComparisonAdmin(admin.ModelAdmin):
    list_display = ['name', 'user', 'product_count', 'created_at']
    list_filter = ['user']
    search_fields = ['name', 'user__username']
    filter_horizontal = ['products']
    
    def product_count(self, obj):
        return obj.products.count()
    product_count.short_description = 'Products'

@admin.register(SavedList)
class SavedListAdmin(admin.ModelAdmin):
    list_display = ['name', 'user', 'list_type', 'item_count', 'is_public', 'created_at']
    list_filter = ['list_type', 'is_public', 'user']
    search_fields = ['name', 'user__username']
    
    def item_count(self, obj):
        return obj.savedlistitem_set.count()
    item_count.short_description = 'Items'
