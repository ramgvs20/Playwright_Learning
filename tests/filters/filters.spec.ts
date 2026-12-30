import{test,expect} from '@playwright/test'
test.beforeEach(async({page})=>{
    await page.goto('https://sdetqa.vercel.app/filters_practice');
})

//Filter using hasText
test("Filters test",async({page})=>{
const productbutton2=page.getByRole('listitem').filter({hasText:'Product 2'})
.getByRole('button',{name:'Add to cart'})
await expect(productbutton2).toBeVisible();
await productbutton2.click();

})
test('Filter having counting Not Text',async({page})=>{
const instock=page.locator(".card").nth(1).getByRole('listitem').
filter({hasNotText:'Out of stock'})
//counting stock
await expect(instock).toHaveCount(3);
})

test('Filter having counting InStockItem',async({page})=>{
const instock=page.locator(".card").nth(1).getByRole('listitem').
filter({hasNotText:'Out of stock'})
//counting stock
await expect(instock).toHaveCount(3)
})

test("filtering By Using TestId",async({page})=>{
    
    const apple=page.getByTestId('apple');
    const orange=page.getByTestId('orange');
    const banana=page.getByTestId('banana');
    const kiwi=page.getByTestId('kiwi');
    const mango=page.getByTestId('mango');
    //verfit the Visibility of the fruits
await expect(apple).toBeVisible();
await expect(orange).toBeVisible();
await expect(banana).toBeVisible();
await expect(kiwi).toBeVisible();
await expect(mango).toBeVisible();
//Verfiy the text of the fruits
await expect(apple).toContainText('apple');
await expect(orange).toHaveText('🍊 orange');
await expect(banana).toHaveText('🍌 banana');
await expect(kiwi).toHaveText('🥝 kiwi');
await expect(mango).toHaveText('🥭 mango');
});

test("Filtering the items by using TestId ",async({page})=>{
const testidElements=page.locator('[data-testid]')
const firstTestIdElement=testidElements.first();
const lastTestIdElement=testidElements.last();
const countTestIdElements=await testidElements.count();
const nthItem=await testidElements.nth(2);
console.log("Fruits........",await firstTestIdElement.innerText(),
await lastTestIdElement.innerText(),await countTestIdElements,
await nthItem.innerText());
})

test.only("Find Say hello for mary",async({page})=>{
    const hellomary=page.getByRole('listitem').filter({hasText:'mary'}).
    getByRole('button',{name:'Say hello'});
    await expect(hellomary).toBeVisible();

    await hellomary.click();

})

test.afterEach(async({page})=>{
    await page.close();
})