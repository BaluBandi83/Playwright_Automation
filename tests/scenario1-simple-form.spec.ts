import { test, expect } from '../fixtures';

test.describe('Scenario 1: Simple Form Demo', () => {
  
  test('Simple Form Demo Test', async ({ page, homePage, simpleFormPage }) => {
    
    console.log('Step 1: Opening LambdaTest Selenium Playground');
    await homePage.goto();
    
    console.log('Step 2: Clicking Simple Form Demo');
    await homePage.clickSimpleFormDemo();
    
    console.log('Step 3: Validating URL contains simple-form-demo');
    await expect(page).toHaveURL(/simple-form-demo/);
    
    console.log('Step 4: Creating test message variable');
    const testMessage = 'Welcome to LambdaTest';
    
    console.log('Step 5: Entering message in text box');
    await simpleFormPage.enterMessage(testMessage);
    
    console.log('Step 6: Clicking Get Checked Value button');
    await simpleFormPage.clickGetCheckedValue();
    
    console.log('Step 7: Validating message is displayed correctly');
    await expect(simpleFormPage.messageDisplay).toHaveText(testMessage);
  });
});