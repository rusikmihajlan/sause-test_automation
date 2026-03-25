class InventoryPage {
    get dropdownSort() {
        return $('//select[@class="product_sort_container"]');
    }
    get priceElements() {
        return $$('//div[@class="inventory_item_price"]');
    }
    async selectSort(value) {
        await this.dropdownSort.selectByAttribute('value', value);
    }
    async getPrices() {
        const prices = await this.priceElements.map(async (element) => {
            const text = await element.getText();
            return parseFloat(text.replace('$', ''));
        });
        return prices;
     }
    get cartBadge() {
        return $('//span[@class="shopping_cart_badge"]');
    }
    buttonItemAction(itemName) {
        return $(`//div[@class="inventory_item_description"][.//div[contains(text(), "${itemName}")]]//button`);
    }
}
export default new InventoryPage();