const {test, expect} = require("playwright/test");
test("web elements test",async({page})=>{
await page.goto("https://selenium.qabible.in/simple-form-demo.php")
const mesg= page.getByPlaceholder('Message')
await mesg.fill("My program")
await page.getByRole("button",{name:'Show Message'}).click()
//await page.pause() //when we need to see the execution
//assertions : to check whether the expected result achieved or not, for assertion playwright is using the 'expect' keyword
//hard assertions:execution stopped if expect line fails
//soft assertion
 await expect(page.locator('#message-one')).toContainText('Your Message :')
await page.pause() // didn't work
})