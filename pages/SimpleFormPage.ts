import { Page, Locator } from '@playwright/test';
import locators from '../data/locators.json';

export class SimpleFormPage {
  readonly page: Page;
  readonly messageInput: Locator;
  readonly getCheckedValueButton: Locator;
  readonly messageDisplay: Locator;

  constructor(page: Page) {
    this.page = page;
    this.messageInput = page.locator(locators.simpleFormPage.messageInput);
    this.getCheckedValueButton = page.locator(locators.simpleFormPage.getCheckedValueButton);
    this.messageDisplay = page.locator(locators.simpleFormPage.messageDisplay);
  }

  async enterMessage(message: string): Promise<void> {
    await this.messageInput.fill(message);
  }

  async clickGetCheckedValue(): Promise<void> {
    await this.getCheckedValueButton.click();
  }

  async getDisplayedMessage(): Promise<string | null> {
    return await this.messageDisplay.textContent();
  }
}