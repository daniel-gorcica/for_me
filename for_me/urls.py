from django.contrib import admin
from django.urls import include, path
from books import views

urlpatterns = [
    path('', views.book_list, name='index'),
    path('admin/', admin.site.urls),
    path('books/', include('books.urls')),
]
