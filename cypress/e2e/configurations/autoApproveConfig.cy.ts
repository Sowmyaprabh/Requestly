import { CommonFlow } from "../../flows/commonFlow";
import { AutoApproveFlow } from "../../flows/configurations/autoApproveFlow";
import '@shelex/cypress-allure-plugin';


describe('Get all Auto Approve field configurations from the API.', () => {

    let autoApproveFlow = new AutoApproveFlow();
    let commonFlow = new CommonFlow();
    let credentials = Cypress.env('credentials');

    beforeEach(() => {
        cy.session('Auto Approve Configuration Session',() => {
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
        autoApproveFlow.getAutoApproveConfigs({config: "Auto Approval Of Quotation", branchName: "JEBEL ALI"});
        cy.logOut();
    });

});