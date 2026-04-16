const {test} = require("playwright/test");

test("locators pgm",async({page})=>{
await page.goto("https://selenium.qabible.in/index.php")
page.locator('#button-one') //id locatorcl
page.locator('.btn btn-primary') //class locator
page.locator('text=Single Input Field') //text is a property
page.locator('xpath=//button[@id="button-one"]') //xpath syntax: //tagname[@attribute="value"]
page.locator('xpath=//div[@class="card-body"]').first()// return first instance
page.locator('xpath=//div[@class="card-body"]').last()// return last instance
page.locator('xpath=//input[@type="checkbox"]').nth(1) // returns the 2nd instance
// syntax: page.getByRole(role, options) 
//  role -> what kind of element it is
// options -> filtering the elements based on the attributes
page.getByRole('button',{name:'Show Message'})
//syntax: page.getByText(text, options)
//text will be filled automatically
page.getByText('Show Message') //comparison is possible only with the visible text
page.getByLabel('Enter Message'); //using label text
page.getByPlaceholder('Message'); //using value of placeholder attribute
})