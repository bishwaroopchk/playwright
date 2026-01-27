import {test, expect} from '@playwright/test';
import { labelsData } from '../utils/jsonParser';

test('open browser', async ({ page }) => {
    await page.goto('https://next-test.condor.com/en-us/');
    expect(page).toHaveTitle('Book Condor flights | Flight tickets with flexible options ');
    labelsData.homePage.title;
});

test('')


