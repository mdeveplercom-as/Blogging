# from django.contrib.auth.models import User
# from django.contrib.auth.forms import UserCreationForm

# class RegisterationForm(UserCreationForm):
#     class Meta:
#         model = User
#         fields = ('email','username','password1','password2')
        
        
        
        
        
        
        
        
        
        
from django import forms
from django.contrib.auth.models import User
from django.contrib.auth.forms import UserCreationForm

class RegisterationForm(UserCreationForm):
    username = forms.CharField(required=True)  # no username validation
    email = forms.CharField(required=True)     # no email validation
    password1 = forms.CharField(widget=forms.PasswordInput, required=True)  # no password validation
    password2 = forms.CharField(widget=forms.PasswordInput, required=True)  # no password match check

    class Meta:
        model = User
        fields = ('email', 'username', 'password1', 'password2')

    def clean_password2(self):
        # skip password match validation
        return self.cleaned_data.get("password2")