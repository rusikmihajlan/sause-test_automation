import LoginPage from '../pageobjects/login.page.js';
import InventoryPage from '../pageobjects/inventory.page.js';

describe('UC-2: Cart State Logic', () => {
    const testItems = [
        { items: ['Sauce Labs Fleece Jacket', 'Sauce Labs Bike Light'] },
    ];
    beforeEach(async () => {
        await LoginPage.open();
        await LoginPage.login();
    });
    testItems.forEach(({items}) => {
        it (`should update badge when adding ${items[0]} and ${items[1]} to cart`, async () => {
            for (const item of items) {
                await InventoryPage.buttonItemAction(item).click();
            }
            await expect(InventoryPage.cartBadge).toHaveText(items.length.toString());
            await InventoryPage.buttonItemAction(items[0]).click();
            await expect(InventoryPage.cartBadge).toHaveText((items.length - 1).toString());
        });
    });
});
