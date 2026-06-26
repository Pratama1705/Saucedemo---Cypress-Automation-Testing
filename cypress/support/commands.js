// =================================================
// Get element based on yaml object model
// ! MAIN GET ELEMENT FOR SOME ENTIRE SCRIPT
// =================================================
Cypress.Commands.add('getElement', (component) => {
  const language = 'id';

  cy.task('getObjectModels', { component, language }).then(({ type, value }) => {
    if (type === 'cssSelector') {
      cy.get(value, { timeout: 60000 });
    } else if (type === 'xpath') {
      cy.xpath(value, { timeout: 60000 });
    } else {
      throw new Error(`Unsupported type: ${type}`);
    }
  });
});

// =================================================
// Logic if some element is shown, do action click
// =================================================
Cypress.Commands.add('ifShownClick', (selectorFind, selectorClick) => {
  cy.get('body').then(($body) => {
    if ($body.find(selectorFind).length > 0) {
      cy.get(selectorClick).click();
      cy.wait(3000);
    }
  });
});

// =================================================
// Type value into field element
// =================================================
Cypress.Commands.add('typeValue', (selector, value) => {
  cy.getElement(selector).type(value).should('have.value', value);
  cy.wait(500);
  cy.captureScreenshot(`Input value ${value} to ${selector}`);
});

// =================================================
// Verify element is visible
// =================================================
Cypress.Commands.add('elementShouldVisible', (selector) => {
  cy.getElement(selector).should('be.visible', { timeout: 60000 });
  cy.captureScreenshot(`Element ${selector} should be visible`);
});

// =================================================
// Verify element contains text is visible
// ! This command only work for element css selector
// ! Only work also for 1 type of language
// =================================================
Cypress.Commands.add('textShouldVisible', (selector, text) => {
  cy.getElement(selector).contains(text).should('be.visible');
});

// =================================================
// Click element based on selector type
// =================================================
Cypress.Commands.add('clickElement', (selector) => {
  cy.getElement(selector).click();
  cy.wait(1000);
});

// =================================================
// Click element contains text
// ! This command only work for element css selector
// ! Only work also for 1 type of language
// =================================================
Cypress.Commands.add('clickText', (selector, text) => {
  cy.getElement(selector).contains(text).click();
  cy.wait(1000);
});

// =================================================
// Scroll to inputted direction form entry point
// inputted locator
// =================================================
Cypress.Commands.add('scrollAction', (selector, direction) => {
  cy.getElement(selector).scrollTo(direction);
  cy.wait(1000);
});

// ===================================================================================================
// ===================================================================================================
// ===================================================================================================

// =================================================
// Open Website LifeSpace
// =================================================
Cypress.Commands.add('visitLifeSpace', () => {
  cy.fixture('authentication').then((auth) => {
    const url = auth.urlWebsite;

    cy.viewport(1366, 768);

    cy.visit(url);
  });
});

// =================================================
// Login LifeSpace
// =================================================
Cypress.Commands.add('login', () => {
  cy.fixture('authentication').then((auth) => {
    const email = auth.validAuthentication.email;
    const password = auth.validAuthentication.password;

    cy.typeValue('authentication/loginElement/emailField', email);
    cy.typeValue('authentication/loginElement/passwordField', password);

    cy.clickElement('authentication/loginElement/loginButton');
    cy.elementShouldVisible('authentication/loginElement/verificationModalPageText');

    for (let i = 1; i <= 6; i++) {
      cy.typeValue(`authentication/loginElement/inputOTPField_${i}`, '1');
    }

    cy.clickElement('authentication/loginElement/verificationOTPButton');
    cy.elementShouldVisible('authentication/loginElement/homePage');
  });
});

// =================================================
// Commands Handler Screenshot
// =================================================
Cypress.Commands.add('captureScreenshot', (stepName) => {
  const testDesc = Cypress.currentTest.titlePath[0].replace(/[^a-zA-Z0-9-_]/g, '_');

  const screenshotName = `${testDesc}-${Date.now()}`;

  cy.screenshot(screenshotName, { capture: 'fullPage' });

  cy.then(() => {
    const screenshotPath = `cypress/screenshots/${screenshotName}.png`;

    return cy.readFile(screenshotPath, 'base64');
  }).then((base64) => {
    const screenshots = Cypress.env('screenshotsList') || [];

    screenshots.push({
      step: stepName,
      screenshotName,
      image: base64,
    });

    Cypress.env('screenshotsList', screenshots);
  });
});
