import { test, expect } from '@playwright/test';

test('add and complete a todo', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/');

  const newTodo = page.getByPlaceholder('What needs to be done?');
  await newTodo.fill('Practise Playwright');
  await newTodo.press('Enter');

  const todo = page.getByTestId('todo-item').filter({ hasText: 'Practise Playwright' });
  await expect(todo).toBeVisible();
  await todo.getByRole('checkbox').check();
  await expect(todo.getByRole('checkbox')).toBeChecked();
});
