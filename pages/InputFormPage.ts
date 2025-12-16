import { Page, Locator } from '@playwright/test';
import locators from '../data/locators.json';

interface FormData {
  name: string;
  email: string;
  password: string;
  company: string;
  website: string;
  country: string;
  city: string;
  address1: string;
  address2: string;
  state: string;
  zip: string;
}

export class InputFormPage {
  readonly page: Page;
  readonly nameField: Locator;
  readonly emailField: Locator;
  readonly passwordField: Locator;
  readonly companyField: Locator;
  readonly websiteField: Locator;
  readonly countryDropdown: Locator;
  readonly cityField: Locator;
  readonly address1Field: Locator;
  readonly address2Field: Locator;
  readonly stateField: Locator;
  readonly zipField: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameField = page.locator(locators.inputFormPage.nameField);
    this.emailField = page.locator(locators.inputFormPage.emailField);
    this.passwordField = page.locator(locators.inputFormPage.passwordField);
    this.companyField = page.locator(locators.inputFormPage.companyField);
    this.websiteField = page.locator(locators.inputFormPage.websiteField);
    this.countryDropdown = page.locator(locators.inputFormPage.countryDropdown);
    this.cityField = page.locator(locators.inputFormPage.cityField);
    this.address1Field = page.locator(locators.inputFormPage.address1Field);
    this.address2Field = page.locator(locators.inputFormPage.address2Field);
    this.stateField = page.locator(locators.inputFormPage.stateField);
    this.zipField = page.locator(locators.inputFormPage.zipField);
    this.submitButton = page.locator(locators.inputFormPage.submitButton);
    this.successMessage = page.locator(locators.inputFormPage.successMessage);
  }

  async clickSubmit(): Promise<void> {
    await this.submitButton.click();
  }

  async fillForm(data: FormData): Promise<void> {
    await this.nameField.fill(data.name);
    await this.emailField.fill(data.email);
    await this.passwordField.fill(data.password);
    await this.companyField.fill(data.company);
    await this.websiteField.fill(data.website);
    await this.countryDropdown.selectOption({ label: data.country });
    await this.cityField.fill(data.city);
    await this.address1Field.fill(data.address1);
    await this.address2Field.fill(data.address2);
    await this.stateField.fill(data.state);
    await this.zipField.fill(data.zip);
  }

  async getSuccessMessage(): Promise<string | null> {
    return await this.successMessage.textContent();
  }

  async isNameFieldRequired(): Promise<boolean> {
    return await this.nameField.getAttribute('required') !== null;
  }
}