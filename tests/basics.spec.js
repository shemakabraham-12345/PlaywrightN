const {test} = require("playwright/test")//importing test module from playwright

test('First playwright script',async({browser})=>{ 
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.google.com")
})
test('Second playwright script using page',async({page})=>{ 
    await page.goto("https://www.google.com")
})