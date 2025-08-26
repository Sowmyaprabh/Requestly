import { SalesEnquiryFlow } from "../../flows/configurations/salesEnquiryFlow";
import { CommonFlow } from "../../flows/commonFlow";
import '@shelex/cypress-allure-plugin';

describe('Get all Sales Enquiry field configurations from the API.', () => {

    let salesEnquiryFlow = new SalesEnquiryFlow();
    let commonFlow = new CommonFlow();
    let credentials = Cypress.env('credentials');

    beforeEach(() => {
        cy.session('Sales Enquiry Configuration Session',() => {
                cy.visit(Cypress.env('url').baseUrl);
                cy.login(credentials);                
                cy.url().should('not.include', '/login');
                cy.get('body').should('not.contain', 'Login');
            },
            {
                validate() {
                    cy.get('body').should('not.contain', 'Login');
                    cy.url().should('not.include', '/login');
                },
                cacheAcrossSpecs: true
            }
        );
    });

    it('should get the all sales enquiry fields config from the API', () => {
        cy.visit(Cypress.env('url').baseUrl);       
        commonFlow.searchAndPickOption({searchValue: "Config", value: "Configuration"});
        salesEnquiryFlow.getSalesEnquiryConfigs({module: "Sales", category: "Enquiry"});
    });

});