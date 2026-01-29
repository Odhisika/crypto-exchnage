from django.contrib import admin
from .models import CryptoCurrency, PaymentMethod, ExchangeRate, Trade, UserProfile

@admin.register(CryptoCurrency)
class CryptoCurrencyAdmin(admin.ModelAdmin):
    list_display = ['name', 'symbol', 'is_active']
    list_filter = ['is_active']

@admin.register(PaymentMethod)
class PaymentMethodAdmin(admin.ModelAdmin):
    list_display = ['name', 'is_active']
    list_filter = ['is_active']

@admin.register(ExchangeRate)
class ExchangeRateAdmin(admin.ModelAdmin):
    list_display = ['cryptocurrency', 'buy_rate', 'sell_rate', 'updated_at']
    list_filter = ['cryptocurrency', 'updated_at']

@admin.register(Trade)
class TradeAdmin(admin.ModelAdmin):
    list_display = ['user', 'cryptocurrency', 'trade_type', 'amount', 'total_price', 'status', 'created_at']
    list_filter = ['trade_type', 'status', 'cryptocurrency', 'created_at']
    search_fields = ['user__username', 'user__email']
    readonly_fields = ['created_at', 'updated_at']
    
    fieldsets = (
        ('Trade Details', {
            'fields': ('user', 'cryptocurrency', 'trade_type', 'amount', 'rate', 'total_price')
        }),
        ('Payment Information', {
            'fields': ('payment_method', 'wallet_address', 'payment_details', 'proof_of_payment')
        }),
        ('Status & Notes', {
            'fields': ('status', 'notes')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'phone_number', 'is_verified', 'created_at']
    list_filter = ['is_verified', 'created_at']
