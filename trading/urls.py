from django.urls import path
from django.contrib.auth import views as auth_views
from . import views

urlpatterns = [
    # Home and static pages
    path('', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('contact/', views.contact, name='contact'),
    path('terms/', views.terms, name='terms'),
    
    # Authentication
    path('register/', views.register, name='register'),
    path('login/', auth_views.LoginView.as_view(), name='login'),
    path('logout/', auth_views.LogoutView.as_view(), name='logout'),
    
    # Trading
    path('dashboard/', views.dashboard, name='dashboard'),
    path('trade-history/', views.trade_history, name='trade_history'),
    path('trade/<str:crypto_symbol>/<str:trade_type>/', views.create_trade, name='create_trade'),
    path('trade-detail/<int:trade_id>/', views.trade_detail, name='trade_detail'),
]