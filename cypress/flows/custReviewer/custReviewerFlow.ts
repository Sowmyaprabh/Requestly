import { CommonPage } from "../../pages/commonPage";
import { CustReviewerPage } from "../../pages/custReviewer/custReviewerPage";

export class  CustReviewer {
  private custodian: CustReviewerPage = new CustReviewerPage();
  
  partySelectors(masterData: any): void {
    masterData.forEach(() => {
      const {text1, text2, description, message} = masterData
      //flow1 for custodian
      this.custodian.selectCypressCard();
      this.custodian.selectViewProject();
      this.custodian.selectRequested();
      this.custodian.selectRowSelection();
      this.custodian.selectAttachment();
      this.custodian.selectDescription(description);
      this.custodian.selectChooseFile();
      this.custodian.selectSaveButton();
      this.custodian.selectMoreToView();
      this.custodian.selectMoveToQuery();
      this.custodian.selectConfirmationQuery();
      this.custodian.selectQuery();
      this.custodian.selectRowSelection();
      this.custodian.selectMoreToView();
      this.custodian.selectMoveToSubmit();
      this.custodian.selectConfirmationSubmit();
      // flow2 for custodian
      this.custodian.selectRequested();
      this.custodian.selectRowSelection();
      this.custodian.selectAttachment();
      this.custodian.selectDescription(description);
      this.custodian.selectChooseFile();
      this.custodian.selectSaveButton();
      this.custodian.selectMessageQuery(message);
      this.custodian.selectMoreToView();
      this.custodian.selectMoveToPartialSubmit();
      this.custodian.selectConfirmationPartialSubmit();
      //flow 1 for reviewer
      this.custodian.selectCypressCard();
      this.custodian.selectViewProject();
      this.custodian.selectSubmitted;
      this.custodian.selectRowSelection();
      this.custodian.selectMoreToView();
      this.custodian.selectReject();
      this.custodian.selectConfirmationReject();
      //flow2 for reviewer
      this.custodian.selectPartialSubmitted();
      this.custodian.selectRowSelection();
      this.custodian.selectMoreToView();
      this.custodian.selectPartialReject();
      this.custodian.selectConfirmationPartialReject();

    });
  }
}
