import { Common, Normalize } from "../types/common"
export class CommonPage {
  commonPath = (obj: Common) => `${obj.tag}[${obj.attribute}="${obj.value}"]`
  commonPathContains = (obj: Common) => `${obj.tag}[${obj.attribute}*="${obj.value}"]`
  normalizePath = (obj: Normalize) => `//${obj.tag}[normalize-space()="${obj.value}"]`
  getPath = (path: string) => path
  

  searchField(value: string) {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'searchField' })).click().type(value).wait(2000)
  }

  pickOption(value: string) {
    cy.get(this.commonPath({ tag: 'div', attribute: 'role', value: 'listbox' })).contains(value).dblclick()
  }


  findRowIndexByTexts(tableSelector: string, matchers: { [columnName: string]: string }) {
    const keys = Object.keys(matchers);
  
    return cy.get(`${tableSelector} tbody tr`).then($rows => {
      let index = -1;
  
      Cypress._.some($rows, (row, i) => {
        const rowText = Cypress.$(row).text().replace(/\s+/g, ' ').trim();
  
        const allMatched = keys.every(key =>
          rowText.toLowerCase().includes(matchers[key].toLowerCase())
        );
  
        if (allMatched) {
          index = i;
          return true; // break loop
        }
        return false;
      });
  
      if (index === -1) {
        throw new Error(`No row found matching: ${JSON.stringify(matchers)}`);
      }
  
      return index + 1; // 1-based index (like in table row numbers)
    });
  }
  
  backBtn() {
    cy.xpath(this.normalizePath({ tag: 'mat-icon', value: 'arrow_back' })).click()
  }

}
