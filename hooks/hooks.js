import {test} from '@playwright/test'
import {logger} from '../utils/loggerUtils.js'
import {config, configuration} from '../config/envConfig.js'

//beforeAll
//beforeEach
//afterAll
//afterEach

test.beforeAll(async () => {
    //console.log("Execution started");
    logger("Execution started");
})      

test.beforeEach(async ({page}) => {
    console.log("Launching the URL");
    //await page.goto('https://www.saucedemo.com/');
    await page.goto(configuration.baseUrl)
    await page.locator('[id="user-name"]').fill(configuration.userName)
    await page.locator('[id="password"]').fill(configuration.passWord)
    await page.click('[id="login-button"]')

})

test.afterEach(async ({page}, testInfo) => {
    if(testInfo.status != testInfo.expectedStatus) {
        await page.screenshot({path:`screenshots/${testInfo.title}.png`});
    }
})

test.afterAll(async () => {
    console.log("Execution completed");
})