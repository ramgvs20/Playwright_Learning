

import {test,expect} from '@playwright/test';

test.describe(async()=>{

  test.beforeEach('Navigate to the File Upload page', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/autoplay.html');
    await expect(page.getByText('AutoPlay')).toBeVisible();
  });



test('dynamictable data finding',async({page})=>{
    const rows = await page.locator('#taskTable tbody tr').all();
    console.log(rows.length);
expect(rows.length).toBeGreaterThan(0);

let cpuLoad;
for(const row of rows){
    const processName=await row.locator('td').nth(0).innerText();
    console.log(processName)
    if(processName==="Chrome"){
cpuLoad=await row.locator('td',{hasText:'%'}).innerText();
console.log(cpuLoad)
const expcpuLoad= await page.locator('strong.chrome-cpu').innerText();
console.log(expcpuLoad);
expect(cpuLoad).toBe(expcpuLoad);
break;
    }
}


})

  test.afterEach('Closing the page', async ({ page }) => {
    await page.close()
  });

})
