import { CommonPage } from './../../pages/commonPage';
import { AutoApproveConfigPage } from '../../pages/configurations/autoApproveConfigPage';
import { AutoApproveConfig } from '../../types/autoApproveConfig';

export class AutoApproveFlow {
    private configPage = new AutoApproveConfigPage();
    private commonPage = new CommonPage();


    getAutoApproveConfigs(obj: AutoApproveConfig) {

        let { config, branchName } = obj

        cy.get(this.commonPage.getPath("mat-form-field")).click();
        cy.get(this.commonPage.commonPath({ tag: 'mat-option', attribute: 'role', value: 'option' })).contains('100').should('exist').click();

        cy.xpath(this.commonPage.normalizePath({ tag: 'span', value: 'Configuration Name' })).scrollIntoView().click();

        cy.intercept('GET', '**/api/v1/auth/configuration*').as('getConfigs');

        cy.get(this.commonPage.commonPath({ tag: 'input', attribute: 'id', value: 'configkeyName' })).should('be.visible').clear().type(config).should('have.value', config);

        cy.wait('@getConfigs').then((interception) => {
            expect(interception?.response?.statusCode).to.eq(200);
            const body = interception?.response?.body;
            const configArray = body.result.content;
            let path = 'cypress/fixtures/resource/autoApproveConfig.json';

            let currBranchConfig = configArray.filter((obj: any) => obj.branchName == branchName)

            currBranchConfig.forEach((item: any) => {
                console.log('??item', item);
                const configValue = item.configVal?.[0]?.configValue?.toLowerCase();
                cy.readFile(path).then((obj: any) => {

                    if (configValue === 'yes' || configValue === 'no') {
                        this.commonPage.findRowIndexByTexts("table", {
                            "Configuration Name": item.configkeyName,
                            "Branch": item.branchName
                        }).then(index => {
                            let row = index - 1;
                            this.configPage.pickTableCell(row, 1);

                            let autoApprove = configValue !== 'yes'
                            obj['autoApprove'] = autoApprove

                            cy.get(this.commonPage.commonPath({ tag: 'mat-button-toggle-group button', attribute: 'type', value: 'button' })).contains(autoApprove ? 'Yes' : 'No').click();
                            cy.get(this.commonPage.commonPath({ tag: 'button', attribute: 'type', value: 'submit', })).contains('Update').click();
                            cy.get(this.commonPage.getPath("nfx-new-global-alert button")).contains('Close').click();
                            cy.get(this.commonPage.commonPath({ tag: 'button', attribute: 'type', value: 'button', })).contains('Close').click();

                            cy.writeFile(path, obj);
                        });
                    }

                })
            })
        })
    }
}