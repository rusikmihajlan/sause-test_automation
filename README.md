Framework: WebdriverIO (v9.27.0)
Environment: Node.js (v.24.13.0), npm (v11.11.0)
Browsers: Firefox, Microsoft Edge

To install the dependencies use:
npm install

To run the tests use:
npm run wdio

UC-1: Sorting Validation
Task is to validate sorting from low to high price works correctly.
What to be executed: 
    We log in, use the built-in sorter with value "low to high", collect the array of prices. 
    Then we convert array of strings to array of numbers and compare it with copy of that array, but sorted with .sort method. 
    If both arrays are equal, then the test is passed.

UC-2: Cart State Logic
Task is to add two items to cart, verify the cart badge shows correct number, then to delete one of items and to validate the cart badge updated to correct number.
What to be executed: 
    We log in (the same way we did in the previous test), and declare two items which will be added to cart. 
    Then we click "add" button of the both items and verify card badge shows "2". 
    Then we click a button of one item once again and validate badge now shows "1". 
    If the badge showed right results both times, then the test is passed.
