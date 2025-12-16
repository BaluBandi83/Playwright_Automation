import { Page, Locator } from '@playwright/test';
import locators from '../data/locators.json';

export class DragDropSlidersPage {
  readonly page: Page;
  readonly slider: Locator;
  readonly rangeValue: Locator;

  constructor(page: Page) {
    this.page = page;
    this.slider = page.locator(locators.dragDropSlidersPage.slider);
    this.rangeValue = page.locator(locators.dragDropSlidersPage.rangeValue);
  }

  async setSliderValue(value: string): Promise<void> {
    await this.slider.click();
    await this.slider.press('End');
    for (let i = 0; i < 5; i++) {
      await this.slider.press('ArrowLeft');
    }
  }

  async getRangeValue(): Promise<string | null> {
    return await this.rangeValue.textContent();
  }
}