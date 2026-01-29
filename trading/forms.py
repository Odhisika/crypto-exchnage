from django import forms
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth.models import User
from .models import Trade, UserProfile
from crispy_forms.helper import FormHelper
from crispy_forms.layout import Layout, Field, Submit, Row, Column

class CustomUserCreationForm(UserCreationForm):
    email = forms.EmailField(required=True)
    phone_number = forms.CharField(max_length=20, required=False)
    
    class Meta:
        model = User
        fields = ('username', 'email', 'password1', 'password2')
    
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.helper = FormHelper()
        self.helper.form_method = 'post'
        self.helper.add_input(Submit('submit', 'Register', css_class='btn btn-primary'))

class TradeForm(forms.ModelForm):
    class Meta:
        model = Trade
        fields = ['amount', 'payment_method', 'wallet_address', 'payment_details']
        widgets = {
            'payment_details': forms.Textarea(attrs={'rows': 3}),
            'amount': forms.NumberInput(attrs={'step': '0.00000001', 'min': '0.00000001'}),
        }
    
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.helper = FormHelper()
        self.helper.form_method = 'post'
        self.helper.layout = Layout(
            Field('amount', placeholder='Enter amount'),
            Field('payment_method'),
            Field('wallet_address', placeholder='Your wallet address (for crypto transfers)'),
            Field('payment_details', placeholder='Bank account details, mobile money number, etc.'),
            Submit('submit', 'Submit Trade Request', css_class='btn btn-success')
        )

class ProofUploadForm(forms.ModelForm):
    class Meta:
        model = Trade
        fields = ['proof_of_payment']
    
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.helper = FormHelper()
        self.helper.form_method = 'post'
        self.helper.add_input(Submit('submit', 'Upload Proof', css_class='btn btn-primary'))
