import LoginPage from '../pageobjects/login.page.js';
import InventoryPage from '../pageobjects/inventory.page.js';

describe('UC-2: Cart State Logic', () => {
    const testData = [
        { item1: 'Sauce Labs Fleece Jacket', item2: 'Sauce Labs Bike Light' },
    ];
    beforeEach(async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');
    });
    testData.forEach(({item1, item2}) => {
        it (`should update badge when adding ${item1} and ${item2} to cart`, async () => {
            await InventoryPage.buttonItemAction(item1).click();
            await InventoryPage.buttonItemAction(item2).click();
            await expect(InventoryPage.cartBadge).toHaveText('2');
            await InventoryPage.buttonItemAction(item1).click();
            await expect(InventoryPage.cartBadge).toHaveText('1');
        });
    });
});