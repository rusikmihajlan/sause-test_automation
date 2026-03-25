import LoginPage from '../pageobjects/login.page.js';
import InventoryPage from '../pageobjects/inventory.page.js';

describe('UC-1: Sorting Validation', () => {
    beforeEach(async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');
    });
    it('should verify that prices are sorted from low to high', async () => {
        await InventoryPage.selectSort('lohi');
        const actualPrices = await InventoryPage.getPrices();
        const expectedPrices = actualPrices.slice().sort((a, b) => a - b);
        expect(actualPrices).toEqual(expectedPrices);
    });
});