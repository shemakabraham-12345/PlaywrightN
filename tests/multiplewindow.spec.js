const {test} = require("playwright/test");

test('multiple windo test case',async({page,context})=>{
    await page.goto("https://selenium.qabible.in/window-popup.php")
    await page.waitForURL("https://selenium.qabible.in/window-popup.php")
   const popuppromise=context.waitForEvent('page')
    //const popuppromise=page.context
    await page.click("a[title='Follow @obsqurazone on Facebook']")
   // await page.click('role=button[name='Submit'])
   //const popuppromise=context.waitForEvent('page')
   const popup=await popuppromise
   await popup.waitForLoadState()
   //await page.waitForLoadState()
    //await popup.getByText('Email address or phone number').fill("test123@gmail.com");
    await popup.fill('xpath=//input[@type="text"]',"test@test.com");
    await popup.getByText('Password').first().fill("testPassword");
    await page.pause()

})