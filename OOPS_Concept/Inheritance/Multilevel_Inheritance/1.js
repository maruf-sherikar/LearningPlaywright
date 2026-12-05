// GrandFather -> Father -> Son
// BasePAge -> AuthPage -> AdminPage    


class BasePage{
    constructor(name){
        this.name = name;

    }
    open(){
        console.log("OPEN " + this.name);
    }
}

class AuthPage extends BasePage{
    login(user){
        console.log("LOGIN " + user);  
    }
}

class AdminPage extends AuthPage{
    constructor(){
        super("Login Panel");
    }

    ManageUser(){
        console.log("Admin managing users");
    }

}

let admin = new AdminPage();
admin.open();
admin.login("Super Admin");
admin.ManageUser();