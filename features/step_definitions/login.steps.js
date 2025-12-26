import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page.js';
/** @type {LoginPage} */
let loginPage;

Given('I am on the login page', async function () {
  loginPage = new LoginPage(this.page);
  await loginPage.navigate();
});

When('I click on the login button', async function () {
  await loginPage.clickOnLogin()
});

When('I enter valid username {string}', async function (username) {
  await loginPage.enterUsername(username);
});

When('I enter valid password {string}', async function (password) {
  await loginPage.enterPassword(password);
});


When('I click the login button', async function () {
  await loginPage.clickLoginButton();
});

Then('I should be logged in successfully', async function () {
  await loginPage.getDashboardElement()  
});

Then('I log out from the application', async function () {
  await loginPage.logoutFromApplication()
});


Then('I should be redirected back to the login page', async function () {

  await loginPage.getLoginPage()
});