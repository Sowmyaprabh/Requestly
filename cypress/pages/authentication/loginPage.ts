import { Normalize, } from "../../types/common";
import { LoginPath } from "../../types/login";
import { CommonPage } from "../commonPage";

import { loginSelectors } from "../../selectorMap/commonSelector";


export class LoginPage {

  commonPage = new CommonPage()

  loginPath = (obj: LoginPath): string => `${obj.tag}[${obj.attribute}="${obj.value}"]`;
  xpathNormalize = (obj:Normalize)=> `//${obj.tag}[normalize-space()="${obj.value}"]`
  

  enterSaasId(saasId: string) {
    cy.pathSelector(loginSelectors.saasId).clear().type(saasId);
  }

  enterUsername(username: string) {
    cy.pathSelector(loginSelectors.username).clear().type(username);
  }

  enterPassword(password: string) {
    cy.pathSelector(loginSelectors.password).clear().type(password);
  }
  selectGroupCompany(){
    cy.pathSelector(loginSelectors.loginButton).click()
  }

  selectOption(value:string){
  cy.get(this.commonPage.commonPath({tag: 'mat-option', attribute: 'role', value: 'option' })).contains(value).click()
}

selectCompany(){
  cy.get(this.commonPage.commonPath({ tag: 'mat-select', attribute: 'formcontrolname', value: 'companyId' })).click()
}


selectBranch(){
  cy.get(this.commonPage.commonPath({ tag: 'mat-select', attribute: 'formcontrolname', value: 'branchId' })).click()
}


  submit() {
    cy.get(this.loginPath({ tag: 'button', attribute: 'type', value: 'submit' })).click().wait(3000);
  }

  profileIcon(){
    cy.xpath(this.xpathNormalize({ tag: 'mat-icon', value: 'arrow_drop_down' })).click();
  }

  clickLocationIcon(){
    cy.xpath(this.xpathNormalize({ tag: 'mat-icon', value: 'my_location' })).click();
  }

  okBtn() {
    cy.get(this.loginPath({ tag: 'button', attribute: 'type', value: 'submit' })).click()
  }

  logOutBtn(){
    cy.get(this.loginPath({ tag: 'button', attribute: 'role', value: 'menuitem' })).contains('Log Out').click();
  }

  

}
