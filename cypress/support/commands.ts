import { LoginFlow } from '../flows/authentication/loginFlow';
import { Login } from '../types/login';


let loginFlow = new LoginFlow();

declare global {
    namespace Cypress {
        interface Chainable<Subject> {
            visitPage(): Cypress.Chainable<void>;
            login(obj: Login): Cypress.Chainable<void>;
            logOut(): Cypress.Chainable<void>;
            pathSelector(obj: { path: string; type: string }): Cypress.Chainable<JQuery<HTMLElement>>;
            checkValidationError(obj: { path: string; type: string }, expectedMessage: string, options?: { mode: 'strict' | 'loose' }): Cypress.Chainable<void>;
            xpath(selector: string): Cypress.Chainable<JQuery<HTMLElement>>;
           allure(): any;
        }
    }
}

function visitPage() {
    const details = Cypress.env('url');
    cy.visit(details['baseUrl'])
}

Cypress.Commands.addAll({
    visitPage,
    login: (obj: Login) => {
        cy.visitPage();
        loginFlow.login(obj);
    },
    logOut: () => {
        loginFlow.logOut();
    },
    
    pathSelector: (obj) => {
        cy.pathSelector({ path: 'input[formcontrolname="connectionPortId"]', type: 'css' })
        .last()
        .scrollIntoView()
        .should('be.visible')
        .type('MUMBAI');
    },
    checkValidationError: (obj, expectedMessage, options = { mode: 'strict' }) => {
        const { path, type } = obj;
        const { mode } = options;
     
        const getElement = type === 'xpath' ? cy.xpath(path) : cy.get(path);
     
        return getElement.then(($el) => {
            const actualText = $el.text().replace(/\s+/g, ' ').trim();
            const expectedMessages = Array.isArray(expectedMessage) ? expectedMessage : [expectedMessage];
            const missingMessages: string[] = [];
     
            expectedMessages.forEach((msg) => {
                const expectedNormalized = mode === 'loose' 
                    ? msg.toLowerCase().replace(/\s+/g, '') 
                    : msg.toLowerCase();
                const actualNormalized = mode === 'loose' 
                    ? actualText.toLowerCase().replace(/\s+/g, '') 
                    : actualText.toLowerCase();
     
                if (!actualNormalized.includes(expectedNormalized)) {
                    missingMessages.push(msg);
                }
            });
     
            if (missingMessages.length > 0) {
                const screenshotName = `validation_error_${Date.now()}`;
                cy.screenshot(screenshotName);
     
                cy.allure().severity('critical');
                cy.allure().tag('UI-Validation', 'Missing-ErrorMessage');
                cy.allure().logStep(
                    `Validation errors missing: ${missingMessages.join(', ')}\nActual text: "${actualText || 'NO ERROR MESSAGE'}"`
                );
                cy.allure().attachment(
                    'Screenshot on Error',
                    `cypress/screenshots/${Cypress.spec.name}/${screenshotName}.png`,
                    'image/png'
                );
     
                throw new Error(`Validation messages missing: ${missingMessages.join(', ')}`);
            }
     
            expect(true).to.equal(true); // validation passed
        });
    }
})
Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
})
