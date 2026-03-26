Framework: WebdriverIO (v9.27.0)
Environment: Node.js (v.24.13.0), npm (v11.11.0)
Browsers: Firefox (v149.0), Microsoft Edge (v146.0.3856.72)

To install the dependencies use:
npm install

To run the tests use:
npm run wdio

UC-1: Sorting Validation.
Task is to validate sorting from low to high price works correctly.
Test logic:
    1. Log in, use the built-in sorter with value "low to high".
    2. Collect the array of prices. 
    3. Convert array of strings to array of numbers. 
    4. Compare it with copy sorted with .sort method. 
    5. If both arrays are equal, then the test is passed.

UC-2: Cart State Logic.
Task is to verify badge number updates correctly when number of items in the cart changes.
Test logic:
    1. Log in and declare two specific items which will be added to cart. 
    2. Click "add" button of the both items and verify card badge shows "2". 
    3. Remove one of the items and validate badge now shows "1". 
    4. If the badge showed right results both times, then the test is passed.