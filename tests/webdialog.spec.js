const {test} = require('@playwright/test'); //exact package name of npm package
const { AsyncLocalStorage } = require('node:async_hooks');

test('Popup validations', async({page})=>{
await page.goto('https://selenium.qabible.in/javascript-alert.php');

// page.waitForEvent('dialog'); commenting bcz testscripts may fail due to page slowness
// page.on('dialog',dialog=>dialog.accept()); //to press ok button
page.on('dialog',dialog=>dialog.dismiss()); //to press cancel button
const clickMeButton = page.getByText('Click me!').nth(1);
await clickMeButton.click();
await page.pause();
});

test('Frame handling', async({page})=>{
await page.goto('https://demoqa.com/frames');
const framePage = page.frameLocator('#frame1'); //syntax of frame
console.log(await framePage.getByText('This is a sample page').textContent()); //will print the text content in console
await page.pause();
});

test.only('Hover validations', async({page})=>{

await page.goto('https://selenium.qabible.in/javascript-alert.php');

const inputFormLink = page.getByRole('link',{name:'Input Form'});
await inputFormLink.hover();
await page.pause();

// .click({button:'right'}) // to su=imulate right click on an element

});

test('popups', async({page})=>{

await page.goto('https://demo.guru99.com/test/delete_customer.php');

const submitButton = page.locator('xpath=//input[@type="submit"]');
page.waitForEvent('dialog');
page.on('dialog',dialog=>dialog.accept());
console.log(dialog.message());
submitButton.click();

await page.pause();
});