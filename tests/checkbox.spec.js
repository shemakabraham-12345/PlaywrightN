const {test} = require("playwright/test");

test('checkbox program',async({page})=>{
await page.goto("https://selenium.qabible.in/check-box-demo.php")
//await page.waitForTimeout(2) //time in millisec
await page.waitForURL('https://selenium.qabible.in/check-box-demo.php')
//await page.waitForLoadState("networkidle") // commonly used to load the webpage,network issue
const chk= await page.locator('#check-box-one')
await page.waitForSelector('#check-box-one') // wait for the locator to load
await chk.click()
await page.setDefaultTimeout(5)//time in millisec
await page.pause()
})

test.only('dropdown test script',async({page})=>{
await page.goto('https://www.saucedemo.com')
await page.getByPlaceholder('Username').fill("standard_user")
await page.getByPlaceholder('Password').fill("secret_sauce")
await page.getByRole('button',{name:'login-button'})
const drop= await page.locator('xpath=//select[@class="product_sort_container"]')
//const drop= await page.getByRole('combobox') //'keyword used for identifying dropdown from DOM
 await drop.selectOption('lohi') //select by value
 await page.pause()
 await drop.selectOption({label:'Price (high to low)'}) //select by visible text
await drop.selectOption({index:1})
 await page.pause()
})