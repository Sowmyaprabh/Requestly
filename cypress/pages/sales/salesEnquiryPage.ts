import { Common, Normalize } from "../../types/common";
import moment from 'moment';


export class SalesEnquiryPage {

  cssSelector = (obj: Common) => `${obj.tag}[${obj.attribute}="${obj.value}"]${obj?.otherPath ?obj?.otherPath : '' }`
  cssCantains = (obj: Common) => `${obj.tag}[${obj.attribute}*="${obj.value}"]`
  commonPath = (obj: Common) => `${obj.tag}[${obj.attribute}="${obj.value}"]`
  xpathNormalize = (obj: Normalize) => `//${obj.tag}[normalize-space()="${obj.value}"]`

  xpathSelector = (obj: Common) => `//${obj.tag}[@${obj.attribute}="${obj.value}"]`

  xpathContains = (obj: Common) => `//${obj.tag}[contains(@${obj.attribute},"${obj.value}")]`




  clickSearchField(value: string) {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'searchField' })).click().type(value)
  }
  searchSelectorValue(value: string) {
    cy.xpath(this.xpathNormalize({ tag: 'div', value })).click()
  }
  salesEnquiryListHeader(value: string) {
    cy.xpath(this.xpathNormalize({ tag: 'h2', value })).should('be.visible').and('contain', value)
  }
  clickcreateEnquiryButton(value: string) {
    cy.xpath(this.xpathNormalize({ tag: 'span', value })).click()
  }
  backToEnquiryListHeader(value: string) {
    cy.xpath(this.xpathNormalize({ tag: 'h2', value })).should('be.visible').and('contain', value)
  }
  clickcustomerNameField() {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'customerId' })).click()
  }
  selectCustomerName(value: string) {
    cy.xpath(this.xpathNormalize({ tag: 'div', value })).click()
  }
  clickOriginField(value: string) {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'originId' })).click().type(value)
  }
  selectOriginField(value: string) {
    cy.xpath(this.xpathNormalize({ tag: 'div', value })).click()
  }
  clickDestinationField(value: string) {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'destinationId' })).click().type(value)
  }
  selectDestinationField(value: string) {
    cy.xpath(this.xpathNormalize({ tag: 'div', value })).click()
  }
  clickTermsofShipmentField(value: string) {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'tosId' })).click().type(value)
  }
  clickCalenderField() {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'cargoReadyDate' })).click().type(moment().format('MM/DD/YYYY'))
  }
  enterCommodityDescription(value: string) {
    cy.get(this.commonPath({ tag: 'textarea', attribute: 'formControlName', value: 'commodityDescription' })).click().type(value)
  }
  enterNoOfPiece(value: string) {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'noOfPiece' })).last().click().type(value)
  }
  enterlength(value: string) {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'length' })).last().click().type(value)
  }
  enterwidth(value: string) {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'width' })).last().click().type(value)
  }
  enterheight(value: string) {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'height' })).last().click().type(value)
  }
  entergrossWeightPerPiece(value: string) {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'grossWeightPerPiece' })).last().click().type(value)
  }
  clickcopyIcon() {
    cy.xpath(this.xpathNormalize({ tag: 'mat-icon', value: 'file_copy' })).click();
  }
  addDimensionButton() {
    cy.xpath(this.xpathNormalize({ tag: 'mat-icon', value: 'add_circle' })).click();
  }
  addRouteButton() {
    cy.xpath(this.xpathNormalize({ tag: 'mat-icon', value: 'add_circle_icon' })).click();
  }
  clickMoveField() {
    cy.get(this.commonPath({ tag: 'mat-select', attribute: 'formControlName', value: 'moveBy' })).click()
  }
  selectFrom(value: string) {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'from' })).click().type(value)
  }
  selectTo(value: string) {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'to' })).click().type(value)
  }
  enterEtd() {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'etd' })).last().click().type(moment().format('MM/DD/YYYY'));
  }
  enterEta() {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'eta' })).last().click().type(moment().format('MM/DD/YYYY'));
  }
  selectCarrierVessel(value: string) {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'carrierOrVesselId' })).click().type(value)
  }
  clickFlightNumber(value: string) {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'flightNoOrVoyageNo' })).click().type(value)
  }
  selectStatus(value: string) {
    cy.get(this.commonPath({ tag: 'mat-select', attribute: 'formControlName', value: 'status' })).click()
  }
  clickAddRoutingButton(value: string) {
    cy.xpath(this.xpathNormalize({ tag: 'span', value })).click()
  }
  clickDeleteIcon() {
    cy.xpath(this.xpathNormalize({ tag: 'mat-icon', value: 'delete_outline' })).click();
  }
  clickEditIcon() {
    cy.xpath(this.xpathNormalize({ tag: 'mat-icon', value: 'edit' })).click();
  }
  clickUpdateButton() {
    cy.xpath(this.xpathNormalize({ tag: 'span', value: 'Update' })).scrollIntoView().click().wait(4000)
  }
  clickSaveButton() {
    cy.xpath(this.xpathNormalize({ tag: 'span', value: 'Save' })).click().wait(6000)
  }

  statusChanged(value: string) {
    cy.xpath(this.xpathNormalize({ tag: 'strong', value }))
      .scrollIntoView()
      .should('be.visible')
      .and('contain', value);
  }

  clickEnquiryNoSearchField(value: string) {

    cy.xpath(this.xpathNormalize({ tag: 'span', value: 'Enquiry No' })).scrollIntoView().click().wait(2000);
    cy.get(this.commonPath({ tag: 'input', attribute: 'id', value: 'enquiryNo' })).should('be.visible').type(value)
    cy.wait(2000)
    cy.get(this.xpathNormalize({ tag: 'span', value: 'mat-checkbox-inner-container' })).click()

  }
  clickMoreIconinList() {
    cy.get(this.cssSelector({ tag: 'table', attribute: 'id', value: 'common-table', otherPath: ' tbody tr:first-child td' })).last().click();
  }

  clickEditIconinList() {
    cy.xpath(this.xpathNormalize({ tag: 'span', value: 'Edit' })).click().wait(2000);
  }
  statusLabelinEditScreen(value: string) {
    cy.xpath(this.xpathNormalize({ tag: 'strong', value })).should('be.visible').and('contain', value)
  }
  statusValueinEditScreen(value: string) {
    cy.get(this.commonPath({ tag: 'div', attribute: 'class', value: 'spot_followup_active' })).and('contain', value)
  }

  createquotebutton(value: string) {
    cy.get(this.commonPath({ tag: 'button', attribute: 'type', value: 'submit' })).contains(value).scrollIntoView().click().wait(1000)
  }

  addChargeButton() {
    cy.xpath(this.xpathNormalize({ tag: 'mat-icon', value: 'add_circle' })).click();
  }

  isdisplaySendforapproval(value: string) {
    cy.get(this.commonPath({ tag: 'button', attribute: 'type', value: 'submit' })).contains(value).scrollIntoView()
  }
  isdisplayquoteCurrencyLabel(value: string) {
    cy.xpath(this.xpathNormalize({ tag: 'mat-label', value: 'Quote Currency' })).contains(value)
  }


  clickchargeField() {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'chargeId' })).click()

  }
  clickchargeValue(value: string) {
    cy.get(this.cssSelector({ tag: 'div', attribute: 'role', value: 'listbox', otherPath: ' span' })).contains(value).click()
  }

  clickUnitField() {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'unitId' })).click()
  }
  clickUnitValue(value: string) {
    cy.get(this.cssSelector({ tag: 'div', attribute: 'role', value: 'listbox', otherPath: ' span' })).contains(value).click()
  }
  sellPerUnitField(value: string) {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'amountPerUnit' })).type(value)
  }

  clickCostCurrencyField() {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'costCurrencyId' })).click()
  }
  clickCostCurrencyValue(value: string) {
    cy.get(this.cssSelector({ tag: 'div', attribute: 'role', value: 'listbox', otherPath: ' span' })).contains(value).click()
  }
  clickRoeField(value: string) {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'buyRoe' })).type(value)
  }
  clickCostperUnitField(value: string) {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'costPerUnit' })).type(value)
  }
  clickVendorField() {
    cy.get(this.commonPath({ tag: 'input', attribute: 'formControlName', value: 'vendorId' })).click()
  }

   clickVendorValue(value: string){
    cy.get(this.cssSelector({ tag: 'div', attribute: 'role', value: 'listbox', otherPath:' span' })).contains(value).click().wait(2000)
}
clickSendforapproval(value: string){
  cy.xpath(this.xpathNormalize({ tag: 'span', value })).contains(value).scrollIntoView().click({force:true}).wait(5000)
}
waitingForApprovalStatusInList(statusText: string) {
  cy.get('table#common-table tbody tr:first-child td:nth-of-type(9)').should('contain.text', statusText);
}
quoteGeneratedStatus(statusText: string) {
  cy.get('table#common-table tbody tr:first-child td:nth-of-type(9)').should('contain.text', statusText);
}
approvedStatusInList(value: string) {
  cy.xpath(this.xpathNormalize({ tag: 'span', value })).contains(value)
}

quotationApprovalScreenHeader(value: string) {
  cy.xpath(this.xpathNormalize({ tag: 'span', value })).contains(value).wait(5000)
}

enquiryNoField(value: string) {
cy.xpath(this.xpathNormalize({ tag: 'span', value: 'Enquiry No' })).click().wait(2000);
cy.get(this.commonPath({ tag: 'input', attribute: 'id', value: 'quotationNo' })).should('be.visible').type(value).wait(2000)

}

clickActionField() {
  cy.get(this.cssSelector({ tag: 'table tbody tr input', attribute: 'role', value: 'combobox' })).scrollIntoView().should('be.visible').click();
}

actionApproveValue(value: string) {
  cy.xpath(this.xpathNormalize({ tag: 'span', value })).contains(value).click()
}

approveStatusInList(statusText: string) {
  cy.get('table#common-table tbody tr:first-child td:nth-of-type(9)').should('contain.text', statusText);
}







createShipmentButtonInList(value: string) {
  cy.xpath(this.xpathNormalize({ tag: 'span', value })).contains(value).click().wait(7000)
}
backToSalesEnquiryHeader(value: string) {
  cy.xpath(this.xpathNormalize({ tag: 'h2', value })).should('be.visible').and('contain', value)
}

clickPartyTab(value: string) {
  cy.xpath(this.xpathNormalize({ tag: 'span', value })).contains(value).click().wait(2000)
}

clickDestinationAccord(value: string) {
  cy.get('mat-panel-title.mat-expansion-panel-header-title').contains(value).should('be.visible').click();
}
agentName(value: string) {
  cy.get(this.commonPath({ tag: 'input', attribute: 'formcontrolname', value: 'shipper' })).eq(2).click().type(value)
  cy.get('mat-option').eq(1).click().wait(2000)
}
clickCargoDetailsTab(value: string) {
  cy.xpath(this.xpathNormalize({ tag: 'span', value })).contains(value).click().wait(3000)
}
clickPackAndDimAccord(value: string) {
  cy.get('mat-panel-title.mat-expansion-panel-header-title').contains(value).should('be.visible').click();
}
clickExternalPack(value:string) {
  cy.get(this.commonPath({ tag: 'input', attribute: 'formcontrolname', value: 'pack' })).click().type(value)
}
ExternalPackValue() {
  cy.get(this.cssSelector({tag: 'div',attribute: 'role',value: 'listbox', otherPath: ' span.mat-option-text'})).eq(1).click().wait(3000)
}

statusBooked (value:string){
  cy.xpath(this.xpathNormalize({ tag: 'button//span', value })).contains(value)
}

clickMoreTab() {
  cy.xpath(this.xpathNormalize({ tag: 'mat-icon', value: 'more_horiz' })).click();
}
clickEvent() {
  cy.get(this.cssSelector({tag: 'div', attribute: 'class', value: 'cdk-overlay-container', otherPath: ' button:first-of-type'})).first().click();

}

eventPopupHeader(value: string) {
  cy.xpath(this.xpathNormalize({ tag: 'h3', value })).should('be.visible').and('contain', value)
}
clickEventName() {
  cy.get(this.commonPath({ tag: 'input', attribute: 'formcontrolname', value: 'eventId' })).click()
}
eventNameValue(value: string) {
  cy.xpath(this.xpathNormalize({ tag: 'span', value })).click().wait(3000)
}




}