import { test, expect } from '@playwright/test';

const pageurl = 'https://sdetqa.vercel.app/autoplay';

test.describe('Dropdown tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(pageurl);
        await expect(page.getByText('AutoPlay')).toBeVisible();
    });

    test.afterEach(async ({ page }) => {
        await page.close();
    });

    test('Select dropdown', async ({ page }) => {
        const countryselect = page.locator('#country');
        await expect(countryselect).toBeVisible();
        await countryselect.selectOption({ label: 'USA' });
        await expect(countryselect).toHaveValue('usa');

        await countryselect.selectOption({ index: 3 });
        await expect(countryselect).toHaveValue('germany');
        await countryselect.selectOption({ value: 'france', label: 'France' });
        await expect(countryselect).toHaveValue('france');

        const options = countryselect.locator('option');
        await expect(options).toHaveCount(5);

        const options_multipleoptions = page.locator('#country option');
        await expect(options_multipleoptions).toHaveCount(5);

        const dropdowncount = await page.locator('#country option').count();
        expect(dropdowncount).toBe(5);

        const optionText = await options.allTextContents();
        console.log(optionText);
        expect(optionText).toContain('Germany');
        for (const option of optionText) {
            console.log(option);
        }
    });

    test('MultiSelectDropdown', async ({ page }) => {
        const colorselect = page.locator('#colors');
        await expect(colorselect).toBeVisible();
        await colorselect.selectOption([{ label: 'Red' }, { label: 'Blue' }, { label: 'Green' }, { label: 'Yellow' }]);
        await colorselect.selectOption([{ value: 'red' }, { value: 'blue' }, { value: 'green' }, { value: 'yellow' }]);
        await colorselect.selectOption([{ index: 0 }, { index: 1 }, { index: 2 }, { index: 3 }]);
    });


    test('Sorted dropdown should already be in alphabetical order', async ({ page }) => {
    const dropdownOptions = page.locator('#sorted option');  // Fruits - sorted dropdown
    //const dropdownOptions = page.locator('#colors option');  // Colors - not sorted

    const optionsText = await dropdownOptions.allTextContents();  // Returns array of all the text values of the options in the dropdown
    console.log("Options in the dropdown:", optionsText);

    // Store the original list of option texts
    const originalList = optionsText; //It just creates a reference to the same array.If one changes → the other also changes

    //const sortedList = optionsText.sort(); //This is wrong because it sorts the original array and hence both originalList and sortedList will be same (sorted) 
    const sortedList = [...optionsText].sort(); //(spread operator) → creates a new copy of the array

    console.log("Original list:", originalList);
    console.log("Sorted list:", sortedList);

    expect(originalList).toEqual(sortedList);

   
  });

  
});

