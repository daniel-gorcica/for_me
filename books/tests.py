from django.test import TestCase
from django.urls import reverse

from .models import Book


class BookListTests(TestCase):
    def test_book_list_displays_books_and_form(self):
        response = self.client.get(reverse('book_list'))

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Malý princ')
        self.assertContains(response, 'name="title"')
        self.assertContains(response, 'name="author"')

    def test_post_adds_book_and_redirects(self):
        response = self.client.post(
            reverse('book_list'),
            {'title': 'Nová kniha', 'author': 'Nový autor'},
        )

        self.assertRedirects(response, reverse('book_list'))
        self.assertTrue(
            Book.objects.filter(title='Nová kniha', author='Nový autor').exists()
        )

    def test_invalid_post_does_not_add_book(self):
        initial_count = Book.objects.count()

        response = self.client.post(
            reverse('book_list'),
            {'title': '', 'author': 'Nový autor'},
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(Book.objects.count(), initial_count)
        self.assertContains(response, 'This field is required.')

    def test_post_deletes_book_and_redirects(self):
        book = Book.objects.create(title='Kniha k odebrání', author='Autor')

        response = self.client.post(
            reverse('book_delete', args=[book.pk]),
        )

        self.assertRedirects(response, reverse('book_list'))
        self.assertFalse(Book.objects.filter(pk=book.pk).exists())

    def test_get_does_not_delete_book(self):
        book = Book.objects.create(title='Kniha k ponechání', author='Autor')

        response = self.client.get(reverse('book_delete', args=[book.pk]))

        self.assertEqual(response.status_code, 405)
        self.assertTrue(Book.objects.filter(pk=book.pk).exists())