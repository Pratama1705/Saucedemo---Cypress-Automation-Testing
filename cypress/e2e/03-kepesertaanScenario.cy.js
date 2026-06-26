describe('Kepesertaan Sub Menu', () => {
  beforeEach(() => {
    cy.visitLifeSpace();
    cy.login();
  });

  it('Open Kepesertaan Sub Menu & Verify Table Column', () => {
    // Click menu kontrak dplk
    cy.clickElement('contractDPLK/ringkasanElement/contractDPLKMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/kepesertaanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/administrasiSubMenu');

    // Click menu sub menu kepesertaan dplk
    cy.clickElement('contractDPLK/ringkasanElement/kepesertaanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/numberText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contractNumberText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/companyNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/participantNumberText');
    // cy.elementShouldVisible('contractDPLK/ringkasanElement/participantBirthDateText');

    cy.scrollAction('contractDPLK/ringkasanElement/tableContainer', 'right');

    cy.elementShouldVisible('contractDPLK/ringkasanElement/validDateText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/participantStatusText');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/workflowStatusText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/freezeText');
  });

  it('Open Detail Participant Data', () => {
    // Click menu kontrak dplk
    cy.clickElement('contractDPLK/ringkasanElement/contractDPLKMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/kepesertaanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/administrasiSubMenu');

    // Click menu sub menu kepesertaan dplk

    // Click menu kontrak dplk
    cy.clickElement('contractDPLK/ringkasanElement/kepesertaanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/numberText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contractNumberText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/companyNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/participantNumberText');

    cy.scrollAction('contractDPLK/ringkasanElement/tableContainer', 'right');

    // cy.elementShouldVisible('contractDPLK/ringkasanElement/participantBirthDateText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/validDateText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/participantStatusText');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/workflowStatusText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/freezeText');

    // Click first verified participant data
    cy.clickElement('contractDPLK/kepesertaanElement/verifiedParticipantDetailIcon');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/informationNonMandatoryText');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/identityNumberField');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/homePhoneNumberField');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/fullNameField');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/emailField');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/firstNameField');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/indonesiaCitizenRadioButton');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/foreignCitizenRadioButton');

    cy.scrollTo('bottom');

    cy.elementShouldVisible('contractDPLK/kepesertaanElement/lastNameField');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/npwpField');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/genderDropdown');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/requiredTaxDropdown');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/birthPlaceField');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/motherMaidenNameField');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/birthDateField');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/occupationField');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/maritalStatusDropdown');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/sourceFundDropdown');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/addressTextArea');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/averageAnnualIncomeDropdown');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/purposeDropdown');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/provinceDropdown');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/cityDropdown');
    cy.elementShouldVisible('contractDPLK/kepesertaanElement/postalCodeField');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/backButton');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/changesHistoryButton');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/renewButton');
  });
});
