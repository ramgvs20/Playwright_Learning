import {test,expect} from '@playwright/test';

const pageurl='https://sdetqa.vercel.app/autoplay';
test.describe('DataEntry Validation',()=>{

    test.beforeEach(async({page})=>{
        await page.goto(pageurl);
        await page.waitForLoadState('domcontentloaded');
        await expect(page.getByText('AutoPlay')).toBeVisible();      
    })

 test('testcase',async({page})=>{
    await expect(page).toHaveURL("https://sdetqa.vercel.app/autoplay");
    await expect(page.getByText('AutoPlay')).toBeVisible();
 })

 test('inputfiledsValidation',async({page})=>{

    const nameFiled=page.getByLabel('Full name');
    
 })

 
})
