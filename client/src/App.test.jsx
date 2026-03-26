import { render, screen, fireEvent } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import App from './App';
import * as api from './services/api';

vi.mock('../services/api', () => ({
  getExpenses: vi.fn(() => Promise.resolve({ data: [] })),
  createExpense: vi.fn(() => Promise.resolve({ data: {} })),
  deleteExpense: vi.fn(() => Promise.resolve({})),
}));

test('renders dashboard heading', async () => {
  render(<App />);
  expect(screen.getByText(/Dashboard Overview/i)).toBeInTheDocument();
});

test('opens add expense form on button click', async () => {
  render(<App />);
  const addButton = screen.getByText(/Add Expense/i);
  fireEvent.click(addButton);
  expect(screen.getByPlaceholderText(/e.g. Grocery Shop/i)).toBeInTheDocument();
});
