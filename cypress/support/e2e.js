// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands';

require('cypress-xpath');

Cypress.on('uncaught:exception', (err, runnable) => {
  return false;
});

afterEach(function () {
  cy.task('generateWordReport', {
    testState: this.currentTest.state,
    testCaseName: Cypress.currentTest.title,
    screenshots: Cypress.env('screenshotsList') || [],
  });

  const htmlCollectData = Cypress.env('htmlGenerator') || [];
  htmlCollectData.push({
    status: this.currentTest.state,
    name: Cypress.currentTest.title,
    image: Cypress.env('screenshotsList') || [],
  });
  Cypress.env('htmlGenerator', htmlCollectData);

  Cypress.env('screenshotsList', []);
});

after(function () {
  cy.log(Cypress.env('htmlGenerator'))
  cy.task('collectors', {
    htmlDataObject: Cypress.env('htmlGenerator') || [],
  });

  Cypress.env('htmlGenerator', []);
});
