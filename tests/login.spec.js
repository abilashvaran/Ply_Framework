import {test} from '@playwright/test';
import {LoginPage} from '../pages/loginPage';  //importing Class from Pages folder 

import userData from '../test-data/data.json'
test('Validate the login', async ({page}) => {

    const lP = new LoginPage(page);
    await page.goto("https://www.saucedemo.com/");
    //await lP.login('performance_glitch_user','secret_sauce');
    await lP.login(userData.validUser.username,userData.validUser.password);
})

test('InValidate the login', async ({page}) => {

    const lP = new LoginPage(page);
    await page.goto("https://www.saucedemo.com/");
    //await lP.login('performance_glitch_user','secret_sauce');
    await lP.login(userData.invalidUser.username,userData.invalidUser.password);

})


//Feature: Validate the application
//Scenario: Verify the user user login
  //Given user launch the application
  //When enter the valid credentials
  //Click the login Button
  //Then it should navigates to the homepage