class Bank{
    constructor(name, branch, accountNumber){
        this.name = name;
        this.branch = branch;
        this.accountNumber = accountNumber;
    }

    balance(){
        console.log("Balance is 1000");
    }
    card(){
        console.log("Card is available");
    }
}

class ICICIBank extends Bank{
    constructor(name, branch, accountNumber){
        super(name, branch, accountNumber);
    }
    AccountDetails(){
        console.log("Bank Name: " + this.name);
        console.log("Branch Name: " + this.branch);
        console.log("Account Number: " + this.accountNumber);
    }

}

let bank = new ICICIBank("ICICI", "Mumbai", "123456");
bank.balance();
bank.card();
bank.AccountDetails();