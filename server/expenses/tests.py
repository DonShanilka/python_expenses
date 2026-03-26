import pytest
from django.urls import reverse
from rest_framework import status
from expenses.models import Expense

@pytest.mark.django_db
class TestExpenseAPI:
    def test_create_expense(self, client):
        url = reverse('expense-list')
        data = {
            "title": "Lunch",
            "amount": "15.50",
            "category": "Food",
            "date": "2026-03-26",
            "description": "Office lunch"
        }
        response = client.post(url, data, format='json')
        assert response.status_code == status.HTTP_201_CREATED
        assert Expense.objects.count() == 1
        assert Expense.objects.get().title == "Lunch"

    def test_get_expenses(self, client):
        Expense.objects.create(title="Bus", amount="2.50", category="Transport", date="2026-03-26")
        url = reverse('expense-list')
        response = client.get(url)
        assert response.status_code == status.HTTP_200_OK
        assert len(response.data) == 1

    def test_invalid_input(self, client):
        url = reverse('expense-list')
        data = {
            "title": "", # Invalid
            "amount": "abc", # Invalid
            "category": "Food",
            "date": "2026-03-26"
        }
        response = client.post(url, data, format='json')
        assert response.status_code == status.HTTP_400_BAD_REQUEST
