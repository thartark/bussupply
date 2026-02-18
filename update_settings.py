import os
import sys

# Add to INSTALLED_APPS
new_apps = [
    'marketplace',
    'delivery',
    'orders',
    'finance',
    'inventory',
    'messaging',
    'reviews',
    'search',
    'payments',
    'analytics',
    
    # Third party apps
    'rest_framework',
    'rest_framework_gis',
    'django_filters',
    'channels',
    'crispy_forms',
    'allauth',
    'allauth.account',
]

# Update REST framework settings
rest_framework_settings = {
    'DEFAULT_FILTER_BACKENDS': [
        'django_filters.rest_framework.DjangoFilterBackend',
        'rest_framework.filters.SearchFilter',
        'rest_framework.filters.OrderingFilter',
    ],
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 20,
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.SessionAuthentication',
        'rest_framework.authentication.TokenAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticatedOrReadOnly',
    ],
}

# Channels settings
channels_settings = {
    'ASGI_APPLICATION': 'localbus.asgi.application',
    'CHANNEL_LAYERS': {
        'default': {
            'BACKEND': 'channels_redis.core.RedisChannelLayer',
            'CONFIG': {
                'hosts': [('127.0.0.1', 6379)],
            },
        },
    },
}

# Celery settings
celery_settings = {
    'CELERY_BROKER_URL': 'redis://localhost:6379/0',
    'CELERY_RESULT_BACKEND': 'redis://localhost:6379/0',
    'CELERY_ACCEPT_CONTENT': ['json'],
    'CELERY_TASK_SERIALIZER': 'json',
    'CELERY_RESULT_SERIALIZER': 'json',
    'CELERY_TIMEZONE': 'UTC',
}

print("Settings update instructions:")
print("1. Add the following apps to INSTALLED_APPS in settings.py:")
for app in new_apps:
    print(f"    '{app}',")
print("\n2. Add REST framework settings:")
for key, value in rest_framework_settings.items():
    print(f"    {key} = {value}")
print("\n3. Add Channels settings if using WebSockets")
print("\n4. Add Celery settings if using background tasks")
