import { Page, Locator } from '@playwright/test';
import locators from '../data/locators.json';

export class HomePage {
  readonly page: Page;
  readonly simpleFormDemoLink: Locator;
  readonly dragDropSlidersLink: Locator;
  readonly inputFormSubmitLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.simpleFormDemoLink = page.locator(locators.homePage.simpleFormDemoLink);
    this.dragDropSlidersLink = page.locator(locators.homePage.dragDropSlidersLink);
    this.inputFormSubmitLink = page.locator(locators.homePage.inputFormSubmitLink);
  }

  async goto(): Promise<void> {
    await this.page.goto('https://www.lambdatest.com/selenium-playground');
  }

  async clickSimpleFormDemo(): Promise<void> {
    await this.simpleFormDemoLink.click();
  }

  async clickDragDropSliders(): Promise<void> {
    await this.dragDropSlidersLink.click();
  }

  async clickInputFormSubmit(): Promise<void> {
    await this.inputFormSubmitLink.click();
  }
}