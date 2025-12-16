import { test, expect } from '../fixtures';

test.describe('Scenario 2: Drag & Drop Sliders', () => {
  
  test('Drag & Drop Sliders Test', async ({ homePage, dragDropSlidersPage }) => {
    
    console.log('Step 1: Opening LambdaTest Selenium Playground');
    await homePage.goto();
    
    console.log('Step 2: Clicking Drag & Drop Sliders');
    await homePage.clickDragDropSliders();
    
    console.log('Step 3: Setting slider value to 95');
    await dragDropSlidersPage.setSliderValue('95');
    
    console.log('Step 4: Validating range value shows 95');
    await expect(dragDropSlidersPage.rangeValue).toHaveText('95');
  });
});