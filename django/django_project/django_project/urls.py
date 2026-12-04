"""
URL configuration for django_project project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""

from django.contrib import admin
from django.urls import path, include 
#include is used to include other URLconfs, so we can include the urls.py from the blog app

urlpatterns = [
    path("admin/", admin.site.urls),
    path("", include("blog.urls")), # ^ "blog /"when we go to the blog/ URL, it will include the urls.py from the blog app
    # "" = default (landing page) which matches the root URL, so when we go to the root URL, it will include the urls.py from the blog app
]
