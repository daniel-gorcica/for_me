from django import forms
from django.forms import ModelForm

from .models import Book


class BookForm(ModelForm):
    class Meta:
        model = Book
        fields = ['title', 'author']
        widgets = {
            'title': forms.TextInput(attrs={'placeholder': 'Např. Malý princ'}),
            'author': forms.TextInput(attrs={'placeholder': 'Např. Antoine de Saint-Exupéry'}),
        }
