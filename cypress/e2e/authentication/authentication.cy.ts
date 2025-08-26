import { LoginFlow } from '../../flows/authentication/loginFlow';
import '@shelex/cypress-allure-plugin';


describe('Authentication Flow', () => {
  const loginScreen = new LoginFlow();
  let credentials = Cypress.env('credentials');
  it('should login successfully with valid credentials', () => {
    cy.visitPage()
    cy.login(credentials)
  });

});
