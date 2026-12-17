class BaseAlert {
    protected createAdd: string;
    protected title: string;
    protected message: string;  
    constructor(createAdd: string , title: string, message: string) {
        this.createAdd = new Date().toLocaleTimeString();
        this.title = title;
        this.message = message;
    }
    protected getheader(): string {
        return `${this.createAdd} - ${this.title}`;
    }
    public showMessage(): void {
        console.log(`${this.getheader()}: ${this.message}`);
    }
}
class ErrorAlert extends BaseAlert {
    private errorCode: number;
    constructor(createAdd: string, title: string, message: string, errorCode: number) {
        super(createAdd, title, message);
        this.errorCode = errorCode;
    }
    public override showMessage(): void {
        console.log(`${this.getheader()} (Error Code: ${this.errorCode}): ${this.message}`);
    }
}

class SuccessAlert extends BaseAlert {
    public override showMessage(): void {
        console.log(` ${this.getheader()}: ${this.message}`);
    }
}


const alert1 = new BaseAlert("เตือนทั่วไป", " ฮิฮิ " , "นี่คือข้อความแจ้งเตือนทั่วไป");
alert1.showMessage();

const alert2 = new ErrorAlert("ข้อผิดพลาด", " ฮิฮิ " , "นี่คือข้อความแจ้งเตือนข้อผิดพลาด", 500);
alert2.showMessage();

const alert3 = new SuccessAlert("สำเร็จ", " ฮิฮิ " , "นี่คือข้อความแจ้งเตือนความสำเร็จ");
alert3.showMessage();