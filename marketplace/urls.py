from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'storefronts', views.VendorStorefrontViewSet, basename='storefront')
router.register(r'categories', views.ProductCategoryViewSet)
router.register(r'products', views.ProductViewSet, basename='product')
router.register(r'comparisons', views.ProductComparisonViewSet, basename='comparison')
router.register(r'saved-lists', views.SavedListViewSet, basename='savedlist')

urlpatterns = [
    path('', include(router.urls)),
    path('search/nearby/', views.ProductViewSet.as_view({'get': 'search_nearby'}), name='search_nearby'),
]
