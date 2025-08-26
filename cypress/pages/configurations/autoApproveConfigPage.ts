import { AutoApproveConfigPath } from "../../types/autoApproveConfig";
import { CommonPage } from "../commonPage";


export class AutoApproveConfigPage {
    private commonPage = new CommonPage();

    pickTableCell(row: number, column: number) {
        cy.get('table tbody tr').eq(row).find('td').eq(column).click();
    }
    
    
}