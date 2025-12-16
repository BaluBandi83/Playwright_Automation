import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SimpleFormPage } from '../pages/SimpleFormPage';
import { DragDropSlidersPage } from '../pages/DragDropSlidersPage';
import { InputFormPage } from '../pages/InputFormPage';

type TestFixtures = {
  homePage: HomePage;
  simpleFormPage: SimpleFormPage;
  dragDropSlidersPage: DragDropSlidersPage;
  inputFormPage: InputFormPage;
};

export const test = base.extend<TestFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  simpleFormPage: async ({ page }, use) => {
    await use(new SimpleFormPage(page));
  },

  dragDropSlidersPage: async ({ page }, use) => {
    await use(new DragDropSlidersPage(page));
  },

  inputFormPage: async ({ page }, use) => {
    await use(new InputFormPage(page));
  },
});

export { expect } from '@playwright/test';