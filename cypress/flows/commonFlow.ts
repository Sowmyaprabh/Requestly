import { CommonPage } from "../pages/commonPage";

export class CommonFlow {
    private commonPage = new CommonPage();

    searchAndPickOption(obj: any) {

        let { searchValue, value } = obj;
        this.commonPage.searchField(searchValue);
        this.commonPage.pickOption(value);
    }

    backButton(){
        this.commonPage.backBtn()
    }
}