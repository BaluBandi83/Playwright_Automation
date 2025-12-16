import { test, expect } from '../fixtures';

test.describe('Scenario 3: Input Form Submit', () => {
  
  test('Input Form Submit Test', async ({ homePage, inputFormPage }) => {
    
    console.log('Step 1: Opening selenium playground and clicking Input Form Submit');
    await homePage.goto();
    await homePage.clickInputFormSubmit();
    
    console.log('Step 2: Clicking Submit without filling information');
    await inputFormPage.clickSubmit();
    
    console.log('Step 3: Asserting required field validation');
    await expect(inputFormPage.nameField).toHaveAttribute('required');
    
    console.log('Step 4: Preparing form data');
    const formData = {
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: 'password123',
      company: 'Test Company',
      website: 'https://testcompany.com',
      country: 'United States',
      city: 'New York',
      address1: '123 Test Street',
      address2: 'Apt 456',
      state: 'NY',
      zip: '10001'
    };
    
    console.log('Step 5: Filling form with data and selecting United States from dropdown');
    await inputFormPage.fillForm(formData);
    
    console.log('Step 6: Clicking Submit after filling all fields');
    await inputFormPage.clickSubmit();
    
    console.log('Step 7: Validating success message');
    await expect(inputFormPage.successMessage).toHaveText('Thanks for contacting us, we will get back to you shortly.');
  });
});