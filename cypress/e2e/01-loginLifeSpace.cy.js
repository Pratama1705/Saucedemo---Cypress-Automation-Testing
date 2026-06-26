describe('Login', () => {
  beforeEach(() => {
    Cypress.env('screenshotsList', []);
    cy.fixture('authentication').as('auth');

    cy.viewport(1280, 720);
    cy.visit('');
    cy.wait(3000);

    // Verify login page loaded
    cy.elementShouldVisible('authentication/loginElement/emailField');
    cy.elementShouldVisible('authentication/loginElement/passwordField');
  });

  it('Users at login page and want to successfully login', () => {
    // const email = auth.validAuthentication.email;
    // const password = validAuthentication.auth.password;

    // Input email & password
    cy.typeValue('authentication/loginElement/emailField', 'akbar@gmail.com');
    cy.typeValue('authentication/loginElement/passwordField', 'Password09!');

    // Click login
    cy.clickElement('authentication/loginElement/loginButton');
    cy.elementShouldVisible('authentication/loginElement/verificationModalPageText');

    // Input OTP (Bypass 1,1,1,1,1,1)
    cy.typeValue('authentication/loginElement/inputOTPField_1', '1');
    cy.typeValue('authentication/loginElement/inputOTPField_2', '1');
    cy.typeValue('authentication/loginElement/inputOTPField_3', '1');
    cy.typeValue('authentication/loginElement/inputOTPField_4', '1');
    cy.typeValue('authentication/loginElement/inputOTPField_5', '1');
    cy.typeValue('authentication/loginElement/inputOTPField_6', '1');

    // Click verification button
    cy.clickElement('authentication/loginElement/verificationOTPButton');
    cy.elementShouldVisible('authentication/loginElement/homePage');
  });
});
