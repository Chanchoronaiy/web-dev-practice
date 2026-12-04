from django.urls import path
from . import views  
# . means current directory, so we are importing views.py from the current directory

urlpatterns = [
    path("", views.home, name="blog-home"), # when we go to the root of the blog app, it will call the home function in views.py
        # "" means you’re already at the blog’s home page, so you don’t need to add anything after the blog/ URL.
    
    path("about/", views.about, name="blog-about"), # when we go to the about/ URL, it will call the about function in views.py
]