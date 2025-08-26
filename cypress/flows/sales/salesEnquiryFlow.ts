import { SalesEnquiryPage } from "../../pages/sales/salesEnquiryPage";
import { CommonPage } from "../../pages/commonPage";
import { CommonFlow } from "../commonFlow";

export class SalesEnquiryFlow {
    salesEnquiryPage = new SalesEnquiryPage();
    commonFlow = new CommonFlow();
    commonPage = new CommonPage();
    createSalesEnquiry(obj: any) {
        cy.readFile('cypress/fixtures/resource/salesEnquiryConfig.json').then((data) => {
            cy.log(data);
            let { config, nonConfig } = data

            this.commonFlow.searchAndPickOption({ searchValue: "Sales Enqu", value: "Sales Enquiry" });
            this.salesEnquiryPage.salesEnquiryListHeader(obj.header);
            this.salesEnquiryPage.clickcreateEnquiryButton(obj.createEnquiryButton);
            this.salesEnquiryPage.backToEnquiryListHeader(obj.backToEnquiryListHeader);
            this.salesEnquiryPage.clickcustomerNameField();
            cy.get(this.commonPage.commonPath({ tag: 'mat-option', attribute: 'role', value: 'option' })).contains(obj.customerName).should('exist').click();
            this.salesEnquiryPage.clickOriginField(obj.origin);
            cy.get(this.commonPage.commonPath({ tag: 'mat-option', attribute: 'role', value: 'option' })).contains(obj.origin).should('exist').click();
            this.salesEnquiryPage.clickDestinationField(obj.destination);
            cy.get(this.commonPage.commonPath({ tag: 'mat-option', attribute: 'role', value: 'option' })).contains(obj.destination).should('exist').click();
            this.salesEnquiryPage.clickTermsofShipmentField(obj.tosId);
            cy.get(this.commonPage.commonPath({ tag: 'mat-option', attribute: 'role', value: 'option' })).contains(obj.tosId).should('exist').click();
            this.salesEnquiryPage.clickCalenderField();
            this.salesEnquiryPage.enterCommodityDescription(obj.commodityDescription);
            this.salesEnquiryPage.enterNoOfPiece(obj.noOfPiece);
            this.salesEnquiryPage.enterlength(obj.length);
            this.salesEnquiryPage.enterwidth(obj.width);
            this.salesEnquiryPage.enterheight(obj.height);
            this.salesEnquiryPage.entergrossWeightPerPiece(obj.grossWeightPerPiece);
            this.salesEnquiryPage.clickcopyIcon();
            cy.get(this.commonPage.commonPath({ tag: 'button', attribute: 'mattooltip', value: 'Delete' })).last().click();
            this.salesEnquiryPage.addDimensionButton();
            this.salesEnquiryPage.enterNoOfPiece(obj.noOfPiece);
            this.salesEnquiryPage.enterlength(obj.length);
            this.salesEnquiryPage.enterwidth(obj.width);
            this.salesEnquiryPage.enterheight(obj.height);
            this.salesEnquiryPage.entergrossWeightPerPiece(obj.grossWeightPerPiece);
            cy.get(this.commonPage.commonPath({ tag: 'button', attribute: 'mattooltip', value: 'Delete' })).last().click();
            this.salesEnquiryPage.addRouteButton();
            this.salesEnquiryPage.selectFrom(obj.from)
            cy.get(this.commonPage.commonPath({ tag: 'mat-option', attribute: 'role', value: 'option' })).contains(obj.from).should('exist').click();
            this.salesEnquiryPage.selectTo(obj.to)
            cy.get(this.commonPage.commonPath({ tag: 'mat-option', attribute: 'role', value: 'option' })).contains(obj.to).should('exist').click();
            this.salesEnquiryPage.enterEtd()
            this.salesEnquiryPage.enterEta()
            this.salesEnquiryPage.selectCarrierVessel(obj.carrierVessel)
            cy.get(this.commonPage.commonPath({ tag: 'mat-option', attribute: 'role', value: 'option' })).contains(obj.carrierVessel).should('exist').click();
            this.salesEnquiryPage.clickFlightNumber(obj.flightNumber)
            this.salesEnquiryPage.selectStatus(obj.status)
            cy.get(this.commonPage.commonPath({ tag: 'mat-option', attribute: 'role', value: 'option' })).contains(obj.status).should('exist').click();
            this.salesEnquiryPage.clickAddRoutingButton(obj.addRouteButton)
            cy.get(this.commonPage.commonPath({ tag: 'span', attribute: 'class', value: 'material-icons' })).click();
            this.salesEnquiryPage.clickDeleteIcon()
            this.salesEnquiryPage.addRouteButton()
            this.salesEnquiryPage.selectFrom(obj.from)
            cy.get(this.commonPage.commonPath({ tag: 'mat-option', attribute: 'role', value: 'option' })).contains(obj.from).should('exist').click();
            this.salesEnquiryPage.selectTo(obj.to)
            cy.get(this.commonPage.commonPath({ tag: 'mat-option', attribute: 'role', value: 'option' })).contains(obj.to).should('exist').click();
            this.salesEnquiryPage.enterEtd()
            this.salesEnquiryPage.enterEta()
            this.salesEnquiryPage.selectCarrierVessel(obj.carrierVessel)
            cy.get(this.commonPage.commonPath({ tag: 'mat-option', attribute: 'role', value: 'option' })).contains(obj.carrierVessel).should('exist').click();
            this.salesEnquiryPage.clickFlightNumber(obj.flightNumber)
            this.salesEnquiryPage.selectStatus(obj.status)
            cy.get(this.commonPage.commonPath({ tag: 'mat-option', attribute: 'role', value: 'option' })).contains(obj.status).should('exist').click();
            this.salesEnquiryPage.clickAddRoutingButton(obj.addRouteButton)
            cy.get(this.commonPage.commonPath({ tag: 'span', attribute: 'class', value: 'material-icons' })).click();
            this.salesEnquiryPage.clickEditIcon()
            this.salesEnquiryPage.clickUpdateButton()
            this.salesEnquiryPage.clickSaveButton()
            cy.wait(2000)

            // this.salesEnquiryPage.statusChanged(obj.statusChange)
        });

    }

    createQuote(obj: any) {
        let { curr, addCharge } = obj;
            
            this.salesEnquiryPage.clickMoreIconinList()
            this.salesEnquiryPage.clickEditIconinList()
            this.salesEnquiryPage.statusLabelinEditScreen(obj.statusLabel)
            // this.salesEnquiryPage.statusValueinEditScreen(obj.currentStatus)
            this.salesEnquiryPage.createquotebutton(obj.createQuoteButton)
            this.salesEnquiryPage.isdisplayquoteCurrencyLabel(obj.quoteCurrencyLabel)

            // this.salesEnquiryPage.addChargeButton()
    
                
            
                this.salesEnquiryPage.clickchargeField();
                this.salesEnquiryPage.clickchargeValue(addCharge.chargeNameValue);
                this.salesEnquiryPage.clickUnitField();
                this.salesEnquiryPage.clickUnitValue(addCharge.unitValue);
                this.salesEnquiryPage.sellPerUnitField(addCharge.sellPerUnit);
                this.salesEnquiryPage.clickCostCurrencyField();
                this.salesEnquiryPage.clickCostCurrencyValue(addCharge.costCurrencyValue);
                this.salesEnquiryPage.clickRoeField(addCharge.roeField);
                this.salesEnquiryPage.clickCostperUnitField(addCharge.costPerUnitField);
                this.salesEnquiryPage.clickVendorField();
                this.salesEnquiryPage.clickVendorValue(addCharge.vendorValue);
                this.salesEnquiryPage.clickSaveButton()
                this.commonFlow.backButton()
           

        if (obj.autoApprove == true) {
            
            this.salesEnquiryPage.approvedStatusInList(obj.currStatus)
        } else {
            this.salesEnquiryPage.quoteGeneratedStatus("QuoteGenerated")
            this.salesEnquiryPage.clickMoreIconinList()
            this.salesEnquiryPage.clickEditIconinList()
            this.salesEnquiryPage.clickSendforapproval(obj.sendForApprovalButton)
            this.salesEnquiryPage.waitingForApprovalStatusInList(obj.currStatus);
            this.commonFlow.searchAndPickOption({ searchValue: "Quote Approval", value: "Quote Approval" })
            this.salesEnquiryPage.quotationApprovalScreenHeader(obj.quotationLabel)
            this.salesEnquiryPage.enquiryNoField(curr.enquiryNo)
            this.salesEnquiryPage.clickActionField()
            this.salesEnquiryPage.actionApproveValue(obj.approveValue)
            this.commonFlow.searchAndPickOption({ searchValue: "Sales Enqu", value: "Sales Enquiry" });
            this.salesEnquiryPage.salesEnquiryListHeader(obj.header);
            this.salesEnquiryPage.approvedStatusInList(obj.approvedStatus);
            

        }

       
    
    }

    createShipment(obj: any) {

        this.salesEnquiryPage.clickMoreIconinList()
        this.salesEnquiryPage.createShipmentButtonInList(obj.createShipment)
        // this.salesEnquiryPage.backToSalesEnquiryHeader(obj.backtoSalesEnquiryHeader);
        this.salesEnquiryPage.clickPartyTab(obj.partyTab)
        this.salesEnquiryPage.clickDestinationAccord(obj.destinationAgentAccord)
        this.salesEnquiryPage.agentName(obj.agentNameValue)
        this.salesEnquiryPage.clickCargoDetailsTab(obj.cargoDetailsTab)
        this.salesEnquiryPage.clickPackAndDimAccord(obj.PackAndDimAccord)
        this.salesEnquiryPage.clickExternalPack(obj.externalPackField)
        this.salesEnquiryPage.ExternalPackValue()
        this.salesEnquiryPage.clickSaveButton()
        this.salesEnquiryPage.statusBooked(obj.shipmentStatusValue)

        this.salesEnquiryPage.clickMoreTab()
        this.salesEnquiryPage.clickEvent()
        this.salesEnquiryPage.eventPopupHeader(obj.eventPopupHeader)
        this.salesEnquiryPage.clickEventName()
        this.salesEnquiryPage.eventNameValue(obj.eventNameValue)
        this.salesEnquiryPage.clickSaveButton()
        this.salesEnquiryPage.clickUpdateButton()


    }

}
