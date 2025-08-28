  import { LoginPage } from '../../pages/authentication/loginPage';
  import { Login } from '../../types/login';

  export class LoginFlow {
    private loginPage: LoginPage = new LoginPage();

    login(obj:Login): void {
      let {saasId,username,password,groupCompany,company,branch} = obj
      this.loginPage.enterSaasId(saasId);
      this.loginPage.enterUsername(username);
      this.loginPage.enterPassword(password);
      this.loginPage.submit();

      this.loginPage.profileIcon()
      this.loginPage.clickLocationIcon()
      this.loginPage.selectGroupCompany()
      this.loginPage.selectOption(groupCompany)
      this.loginPage.selectCompany()
      this.loginPage.selectOption(company)
      this.loginPage.selectBranch()
      this.loginPage.selectOption(branch)
      this.loginPage.okBtn()
    }

    logOut(){
      this.loginPage.profileIcon()
      this.loginPage.logOutBtn()
    }

  }
