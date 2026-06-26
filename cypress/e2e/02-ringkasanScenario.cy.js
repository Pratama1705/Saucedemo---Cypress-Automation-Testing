describe('Ringkasan Sub Menu', () => {
  beforeEach(() => {
    Cypress.env('screenshotsList', []);
    cy.visitLifeSpace();
    cy.login();
  });

  it('Open Ringkasan Sub Menu & Verify Table Column', () => {
    // Click menu kontrak dplk
    cy.clickElement('contractDPLK/ringkasanElement/contractDPLKMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/kepesertaanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/administrasiSubMenu');

    // Click ringkasan sub menu
    cy.clickElement('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/dataContractText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/tableList');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contractNumberText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/companyNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/policyTypeText');

    cy.scrollAction('contractDPLK/ringkasanElement/tableContainer', 'right');

    cy.elementShouldVisible('contractDPLK/ringkasanElement/productNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/allocationTypeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/statusText');
  });

  it('Open Selected Detail Policy', () => {
    // Click menu kontrak dplk
    cy.clickElement('contractDPLK/ringkasanElement/contractDPLKMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/kepesertaanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/administrasiSubMenu');

    // Click ringkasan sub menu & verify table
    cy.clickElement('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/dataContractText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/tableList');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contractNumberText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/companyNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/policyTypeText');

    cy.scrollAction('contractDPLK/ringkasanElement/tableContainer', 'right');

    cy.elementShouldVisible('contractDPLK/ringkasanElement/productNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/allocationTypeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/statusText');

    // Click "Lihat" button on selected policy contract
    cy.clickElement('contractDPLK/ringkasanElement/selectedContract');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/basicInformationText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contributionText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/fundText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/feeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/accountBalanceText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/listParticipantText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/listExportText');
  });

  it('Verify Detail - Basic Information', () => {
    // Click menu kontrak dplk
    cy.clickElement('contractDPLK/ringkasanElement/contractDPLKMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/kepesertaanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/administrasiSubMenu');

    // Click ringkasan sub menu & verify table
    cy.clickElement('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/dataContractText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/tableList');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contractNumberText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/companyNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/policyTypeText');

    cy.scrollAction('contractDPLK/ringkasanElement/tableContainer', 'right');

    cy.elementShouldVisible('contractDPLK/ringkasanElement/productNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/allocationTypeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/statusText');

    // Click "Lihat" button on selected policy contract
    cy.clickElement('contractDPLK/ringkasanElement/selectedContract');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/basicInformationText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contributionText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/fundText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/feeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/accountBalanceText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/listParticipantText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/listExportText');

    // Verify field basic information
    cy.elementShouldVisible('contractDPLK/ringkasanElement/informationNonMandatoryText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/policyNumberField');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/retirementAgeField');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/effectiveDateField');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/policyTypeField');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/earlyRetirementAgeField');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/agreementNumberField');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/backButton');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/changesHistoryButton');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/renewButton');
  });

  it('Verify Detail - Contribution', () => {
    // Click menu kontrak dplk
    cy.clickElement('contractDPLK/ringkasanElement/contractDPLKMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/kepesertaanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/administrasiSubMenu');

    // Click ringkasan sub menu & verify table
    cy.clickElement('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/dataContractText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/tableList');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contractNumberText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/companyNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/policyTypeText');

    cy.scrollAction('contractDPLK/ringkasanElement/tableContainer', 'right');

    cy.elementShouldVisible('contractDPLK/ringkasanElement/productNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/allocationTypeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/statusText');

    // Click "Lihat" button on selected policy contract
    cy.clickElement('contractDPLK/ringkasanElement/selectedContract');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/basicInformationText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contributionText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/fundText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/feeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/accountBalanceText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/listParticipantText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/listExportText');

    // Click contribution tab & verify field
    cy.clickElement('contractDPLK/ringkasanElement/contributionText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/informationNonMandatoryText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/paymentFrequencyDropdown');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/bankContributionAddressField');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/bankContributionAccountNumberField');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/currencyDropdown');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contributionBankCodeDropdown');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/swiftCodeField');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contributionBankAccountNameField');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/backButton');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/changesHistoryButton');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/renewButton');

    cy.scrollTo('bottom');

    cy.elementShouldVisible('contractDPLK/ringkasanElement/contributionDetailText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/employeeLevelText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/workYearText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/fromWorkYearText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/toWorkYearText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/employerContributionText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/percentageText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/nominalText');
    cy.scrollAction('contractDPLK/ringkasanElement/tableContainer', 'right');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/employeeContributionText');
  });

  it('Verify Detail - Fund', () => {
    // Click menu kontrak dplk
    cy.clickElement('contractDPLK/ringkasanElement/contractDPLKMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/kepesertaanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/administrasiSubMenu');

    // Click ringkasan sub menu & verify table
    cy.clickElement('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/dataContractText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/tableList');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contractNumberText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/companyNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/policyTypeText');

    cy.scrollAction('contractDPLK/ringkasanElement/tableContainer', 'right');

    cy.elementShouldVisible('contractDPLK/ringkasanElement/productNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/allocationTypeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/statusText');

    // Click "Lihat" button on selected policy contract
    cy.clickElement('contractDPLK/ringkasanElement/selectedContract');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/basicInformationText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contributionText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/fundText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/feeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/accountBalanceText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/listParticipantText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/listExportText');

    // Click fund tab & verify field
    cy.clickElement('contractDPLK/ringkasanElement/fundText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/employerAllocationPercentageText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/employeeAllocationPercentageText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/fundCodeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/participantChangeableText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/defaultText');
  });

  it('Verify Detail - Fee', () => {
    // Click menu kontrak dplk
    cy.clickElement('contractDPLK/ringkasanElement/contractDPLKMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/kepesertaanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/administrasiSubMenu');

    // Click ringkasan sub menu & verify table
    cy.clickElement('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/dataContractText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/tableList');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contractNumberText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/companyNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/policyTypeText');

    cy.scrollAction('contractDPLK/ringkasanElement/tableContainer', 'right');

    cy.elementShouldVisible('contractDPLK/ringkasanElement/productNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/allocationTypeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/statusText');

    // Click "Lihat" button on selected policy contract
    cy.clickElement('contractDPLK/ringkasanElement/selectedContract');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/basicInformationText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contributionText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/fundText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/feeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/accountBalanceText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/listParticipantText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/listExportText');

    // Click fee tab & verify field
    cy.clickElement('contractDPLK/ringkasanElement/feeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/assetPriceText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/usePriceAssetCheckbox');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/initialFundTransferText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/fundTransferSchemaDropdown');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/fundTransferNominalField');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/fundTransferPercentageField');

    cy.elementShouldVisible('contractDPLK/ringkasanElement/registerFundText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/feeRegisterSchemaField');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/feeRegisterField');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/feeRegisterPercentageField');

    cy.scrollTo('bottom');

    cy.elementShouldVisible('contractDPLK/ringkasanElement/adminFeeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/basedOnAssetCheckbox');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/fixCheckbox');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/assetManagementFeeField');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/handoverFeeField');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/adminFeeSchemaDropdown');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/adminFeeBasedOnContributionCheckbox');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/adminFeeInputtedOnContributionCheckbox');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/switchingFeeField');
  });

  it('Verify Detail - Account Balance', () => {
    // Click menu kontrak dplk
    cy.clickElement('contractDPLK/ringkasanElement/contractDPLKMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/kepesertaanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/administrasiSubMenu');

    // Click ringkasan sub menu & verify table
    cy.clickElement('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/dataContractText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/tableList');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contractNumberText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/companyNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/policyTypeText');

    cy.scrollAction('contractDPLK/ringkasanElement/tableContainer', 'right');

    cy.elementShouldVisible('contractDPLK/ringkasanElement/productNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/allocationTypeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/statusText');

    // Click "Lihat" button on selected policy contract
    cy.clickElement('contractDPLK/ringkasanElement/selectedContract');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/basicInformationText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contributionText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/fundText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/feeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/accountBalanceText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/listParticipantText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/listExportText');

    // Click acc balance tab & verify field
    cy.clickElement('contractDPLK/ringkasanElement/accountBalanceText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/exportButton');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/effectiveDateText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/companySectorText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/businessSectorText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/totalParticipantText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/investmentCodeText');

    cy.elementShouldVisible('contractDPLK/ringkasanElement/contributionText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/topUpText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/otherTransferText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/employerText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/employeeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/dppk92Text');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/dppkText');

    cy.scrollTo('bottom');

    cy.elementShouldVisible('contractDPLK/ringkasanElement/investmentResultText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/finalBalanceText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/adminFeeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/assetPriceText');
  });

  it('Verify Detail - Data Participant', () => {
    // Click menu kontrak dplk
    cy.clickElement('contractDPLK/ringkasanElement/contractDPLKMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/kepesertaanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/administrasiSubMenu');

    // Click ringkasan sub menu & verify table
    cy.clickElement('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/dataContractText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/tableList');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contractNumberText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/companyNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/policyTypeText');

    cy.scrollAction('contractDPLK/ringkasanElement/tableContainer', 'right');

    cy.elementShouldVisible('contractDPLK/ringkasanElement/productNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/allocationTypeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/statusText');

    // Click "Lihat" button on selected policy contract
    cy.clickElement('contractDPLK/ringkasanElement/selectedContract');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/basicInformationText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contributionText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/fundText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/feeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/accountBalanceText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/listParticipantText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/listExportText');

    // Click participant data tab & verify field
    cy.clickElement('contractDPLK/ringkasanElement/listParticipantText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/exportButton');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/numberText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/companyNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/participantNumberText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/participantNameText');
    cy.scrollAction('contractDPLK/ringkasanElement/tableContainer', 'right');

    cy.elementShouldVisible('contractDPLK/ringkasanElement/participantBirthDateText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/validDateText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/participantStatusText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/freezeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/actionText');
  });

  it('Verify Detail - Data Export', () => {
    // Click menu kontrak dplk
    cy.clickElement('contractDPLK/ringkasanElement/contractDPLKMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/kepesertaanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/administrasiSubMenu');

    // Click ringkasan sub menu & verify table
    cy.clickElement('contractDPLK/ringkasanElement/ringkasanSubMenu');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/dataContractText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/tableList');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contractNumberText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/companyNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/policyTypeText');

    cy.scrollAction('contractDPLK/ringkasanElement/tableContainer', 'right');

    cy.elementShouldVisible('contractDPLK/ringkasanElement/productNameText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/allocationTypeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/statusText');

    // Click "Lihat" button on selected policy contract
    cy.clickElement('contractDPLK/ringkasanElement/selectedContract');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/basicInformationText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/contributionText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/fundText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/feeText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/accountBalanceText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/listParticipantText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/listExportText');

    // Click data export tab & verify field
    cy.clickElement('contractDPLK/ringkasanElement/listExportText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/numberText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/dateTimeRequestExportText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/statusText');
    cy.elementShouldVisible('contractDPLK/ringkasanElement/actionText');
  });
});
