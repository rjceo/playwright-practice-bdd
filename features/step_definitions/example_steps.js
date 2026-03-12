const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Given('I am on the example page', async function () {
  await this.page.goto('https://example.com');
});

When('I perform an action', async function () {
  // Add your action here
});

Then('I should see the expected result', async function () {
  // Add your assertion here
});