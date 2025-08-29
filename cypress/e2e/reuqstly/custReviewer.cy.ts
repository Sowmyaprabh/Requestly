import { CustReviewer } from "../../flows/custReviewer/custReviewerFlow";
import { CommonFlow } from "../../flows/commonFlow";
import '@shelex/cypress-allure-plugin';

describe('CustReviewer - Requirement Flows', () => {
  const reviewerFlow = new CustReviewer();
  const commonFlow = new CommonFlow();

  const envName = Cypress.env('env') || 'dev';
  const baseUrl = Cypress.env('custodianRole')[envName].baseUrl;
  const credentials = Cypress.env('credentials');
 // ...existing code...
beforeEach(() => {
  cy.session(
    'CustodianReviewerSession',
    () => {
      cy.visit(baseUrl); // <-- FIXED: use baseUrl variable

      cy.login(credentials);

      cy.url().should('not.include', '/login');
      cy.get('body').should('not.contain', 'login');
    },
    {
      validate() {
        cy.url().should('not.include', '/login');
        cy.get('body').should('not.contain', 'login'); 
      },
      cacheAcrossSpecs: true
    }
  );
  cy.visit(`${baseUrl}/projects`);
  cy.fixture('testdata.json').as('custReviewerData');
});

  it('should execute the complete Custodian flow', function () {
    cy.session('Custodian Session', () => {
      cy.visit(baseUrl);
      cy.login(credentials.custodian);
      cy.url().should('not.include', '/unauthorised');
      cy.get('body').should('not.contain', 'unauthorised');

      commonFlow.searchAndPickOption({
        searchValue: "Requirement",
        value: "Requirement List"
      });
    });

    cy.visit(`${baseUrl}/requirement-list`);
    reviewerFlow.partySelectors(this.custReviewerData.masterData);

    cy.allure().severity("blocker").tag("E2E", "Custodian");
  });

  it('should execute the complete Reviewer flow', function () {
    cy.session('Reviewer Session', () => {
      cy.visit(baseUrl);
      cy.login(credentials.reviewer);
      cy.url().should('not.include', '/unauthorised');
      cy.get('body').should('not.contain', 'unauthorised');

      commonFlow.searchAndPickOption({
        searchValue: "Requirement",
        value: "Requirement List"
      });
    });

    cy.visit(`${baseUrl}/requirement-list`);
    reviewerFlow.partySelectors(this.custReviewerData.masterData);

    cy.allure().severity("blocker").tag("E2E", "Reviewer");
  });
});
