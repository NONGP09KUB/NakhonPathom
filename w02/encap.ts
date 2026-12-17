class BankAccount {
    //properties
    public readonly accountName: string;
    private _balance: number;
    //method เขียนแบบไม่ย่อ
    constructor(a: string, b: number) {
        this.accountName = a;
        this._balance = b;

    }
    get balance(): number {
        return this._balance;
    }
    public deposit(amount: number): void {
        if (amount <= 0) {
            console.log("Deposit amount มากกว่า 0 .");
            return;
        }
        this._balance += amount;
        console.log(`Deposit ${amount} baht. New balance: ${this._balance} baht.`);
    }

    public withdraw(amount: number): void {
        if (amount <= 0) {
            console.log("Withdraw amount น้อยกว่า 0 .");
            return;
        }
        if (amount > this._balance) {
            console.log("Withdraw amount มากกว่า balance .");
            return;
        }
    this._balance -= amount;
    console.log(`Withdraw ${amount} baht. New balance: ${this._balance} baht.`);
    }
    
}

const acc1 = new BankAccount("samat", 1000);
console.log(acc1.accountName);
console.log(acc1.balance);
acc1.deposit(500);
acc1.withdraw(200);

const acc2 = new BankAccount("somchai", 2000);
console.log(acc2.accountName);
console.log(acc2.balance);
acc2.deposit(1000);
