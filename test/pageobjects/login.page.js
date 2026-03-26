class LoginPage {
    get inputUsername() { return $('//input[@id="user-name"]');}
    get inputPassword() { return $('//input[@id="password"]');}
    get loginButton() { return $('//input[@id="login-button"]');}

    async login(username = 'standard_user', password = 'secret_sauce') {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.loginButton.click();
    }
    async open() {
       await browser.url('/');
    }
}

export default new LoginPage();