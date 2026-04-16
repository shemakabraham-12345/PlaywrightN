
const {test} = require("playwright/test");
const dataset= JSON.parse((JSON.stringify(require('../utils/parameterizedtestdata.json'))))
test.beforeEach(async({page})=>{
    await page.goto("https://www.saucedemo.com")
    await page.waitForURL("https://www.saucedemo.com")
})
for(const data of dataset){
test(`@web invalid login for ${data.username} and ${data.password}`, async({page})=>{
    await page.locator("#user-name").fill(data.username)
    await page.locator("#password").fill(data.password)
    const buton= await page.getByRole('button',{name:'login'})
    await buton.click()
// add an assertion
})
}
