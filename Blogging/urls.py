
from django.contrib import admin
from django.urls import path,include
from django.conf.urls.static import static
from django.conf import settings
from . import views
from blogs import views as BlogViews

urlpatterns = [
    path('admin/', admin.site.urls),
    path('',views.home, name="home"),
    path('category/',include('blogs.urls')),
    # search
    path('blogs/search/', BlogViews.search, name="search"),
    # blogs
    path('blogs/<slug:slug>/',BlogViews.blogs, name='blogs'),
    # register
    path('register/',views.register, name='register'),
    # login
    path('login/',views.login, name='login'),
    path('logout/',views.logout, name='logout'),
    # dashboard
    path('dashboard/',include('dashboard.urls')),
    
] + static(settings.MEDIA_URL,document_root=settings.MEDIA_ROOT)
