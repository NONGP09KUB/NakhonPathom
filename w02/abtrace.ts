interface Ipaymentgateway {
    pay(amount: number): boolean;
}
class PaymentGateway implements Ipaymentgateway {
    public pay(amount: number): boolean {
        this.generate(amount);
        this.verify(amount);
        console.log(`Payment of ${amount} processed successfully.`);
        return true;
    }
    private generate(amount: number): void {
        console.log(`Generating payment request for amount: ${amount}`);
    }
    private verify(amount: number): void {
        console.log(`Verifying payment of ${amount}`);
    }
}

class CreditCardPayment extends PaymentGateway {

}
const payment = new CreditCardPayment();
payment.pay(100);

const payment2 = new PaymentGateway();
payment2.pay(200);