const {test} = require("playwright/test");

test("calender",async({page})=>{
   await page.goto('https://selenium.qabible.in/date-picker.php')
    await page.locator('xpath=//i[@class="fa fa-calendar"]').first().click()
await page.locator('xpath=//table[@class="table-condensed"]/tbody/tr[2]/td[2]').click()
await page.pause()
})