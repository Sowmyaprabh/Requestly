import { CommonPage } from './../../pages/commonPage';
import { SalesEnquiryConfigPage } from '../../pages/configurations/salesEnquiryConfigPage';
import { SalesEnquiryConfig } from '../../types/salesEnquiryConfig';

export class SalesEnquiryFlow {
  private configPage = new SalesEnquiryConfigPage();
  private commonPage = new CommonPage();


  getSalesEnquiryConfigs(obj: SalesEnquiryConfig) {

    let { module, category } = obj

    cy.get(this.commonPage.getPath("mat-form-field")).click();
    cy.get(this.commonPage.commonPath({ tag: 'mat-option', attribute: 'role', value: 'option' })).contains('100').should('exist').click();

    cy.xpath(this.commonPage.normalizePath({ tag: 'span', value: 'Module' })).scrollIntoView().click();

    cy.get(this.commonPage.commonPath({ tag: 'input', attribute: 'id', value: 'configModule' })).should('be.visible').clear().type(module).should('have.value', module);

    cy.xpath(this.commonPage.normalizePath({ tag: 'span', value: 'Category' })).scrollIntoView().click();

    cy.intercept('GET', '**/api/v1/auth/configuration*').as('getConfigs');

    cy.get(this.commonPage.commonPath({ tag: 'input', attribute: 'id', value: 'configCategory' })).should('be.visible').clear().type(category).should('have.value', category).wait(2000);

    cy.wait('@getConfigs').then((interception) => {
      expect(interception?.response?.statusCode).to.eq(200);
      const body = interception?.response?.body;

      const configArray = body.result.content;
      const transformedResult: Record<string, { mandatery: boolean }> = {};

      configArray.forEach((item: any) => {
        console.log('??item', item);

        const fullKey = item.configkeyName;
        const shortKey = fullKey.replace(' Mandate In Enquiry', '')
          .replace(/\s(.)/g, (_: any, char: string) => char.toUpperCase()) // camelCase
          .replace(/^\w/, (c: string) => c.toLowerCase()); // lowercase first

        const configValue = item.configVal?.[0]?.configValue?.toLowerCase(); // 'yes' or 'no'

        if (configValue === 'yes' || configValue === 'no') {
          transformedResult[shortKey] = {
            mandatery: configValue === 'yes'
          };
        }
      });
      let path = 'cypress/fixtures/resource/salesEnquiryConfig.json';
      cy.readFile(path).then((obj: any) => {

        obj['config'] = transformedResult;

        cy.writeFile(path, obj);
      })
    })
  }


}