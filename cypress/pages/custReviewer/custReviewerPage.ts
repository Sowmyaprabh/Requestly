import {reqPathSelector} from "../../selectorMap/reqPath";
 
export class CustReviewerPage{
    selectCypressCard() {
        cy.pathSelector(reqPathSelector.cypresscard).click();
    }

    selectViewProject() {
        cy.pathSelector(reqPathSelector.viewProject).click();
    }

    // selectSearch(text: any) {
    // cy.pathSelector(reqPathSelector.search).click().type(text);
    // }
    selectRequested(){
        cy.pathSelector(reqPathSelector.requestFilter).click();

    }

    selectRowSelection() {
        cy.pathSelector(reqPathSelector.rowselection).last().click();
    }

    selectAttachment() {
        cy.pathSelector(reqPathSelector.attachment).click();
    }

    selectDescription(description: any) {
        cy.pathSelector(reqPathSelector.description).click().type(description);
    }

    selectChooseFile() {
        cy.pathSelector(reqPathSelector.chooseFile).click();
    }

    selectSaveButton() {
        cy.pathSelector(reqPathSelector.saveButton).click();
    }

    selectMoreToView() {
        cy.pathSelector(reqPathSelector.moretoview).click();
    }

    selectMoveToQuery() {
        cy.pathSelector(reqPathSelector.movetoQuery).click();
    }

    selectConfirmationQuery() {
        cy.pathSelector(reqPathSelector.confirmButton).click();
    }
    selectSubmitted(){
        cy.pathSelector(reqPathSelector.submittedFilter).click();
    }
    selectPartialSubmitted(){
        cy.pathSelector(reqPathSelector.partialsubFilter)
    }

    selectQuery() {
        cy.pathSelector(reqPathSelector.query).click();
    }

    selectMoveToSubmit() {
        cy.pathSelector(reqPathSelector.movetoSubmit).click();
    }

    selectConfirmationSubmit() {
        cy.pathSelector(reqPathSelector.confirmButton).click();
    }

    selectMessageQuery(message: any) {
        cy.pathSelector(reqPathSelector.queryTextField).click().type(message);
    }

    selectMoveToPartialSubmit() {
        cy.pathSelector(reqPathSelector.movetoPartialsubmit).click();
    }

    selectConfirmationPartialSubmit() {
        cy.pathSelector(reqPathSelector.confirmButton).click();
    }

    selectReject(){
        cy.pathSelector(reqPathSelector.reject).click();

    }
    selectConfirmationReject(){
        cy.pathSelector(reqPathSelector.confirmButton).click();
    }

    selectPartialReject(){
        cy.pathSelector(reqPathSelector.partialReject).click();
    }
    selectConfirmationPartialReject(){
        cy.pathSelector(reqPathSelector.confirmButtonForPartialReject).click();
    }
}
   


