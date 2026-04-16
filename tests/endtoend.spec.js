const {test} = require("@playwright/test");
const data= JSON.parse(JSON.stringify(require("../utils/credentials.json")))
test.beforeEach(async({page})=>{
    await page.goto("https://www.saucedemo.com")
    await page.waitForURL("https://www.saucedemo.com")
})
test("saucedemo",async({page})=>{

    const username=data.username1
    const password=data.password1
    await page.locator("#user-name").fill(username)
    await page.locator("#password").fill(password)
    const buton= await page.getByRole('button',{name:'login'})
    await buton.click()
    await page.pause()

}
)
    