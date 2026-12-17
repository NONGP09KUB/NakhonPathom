class AirConditioner {
    //  properties  
    private _temperature: number = 25;
    private _isOn: boolean = false;
    constructor(temp: number) {
        this._temperature = temp;
    }
    // methods
    get temperature(): number {
        return this._temperature;
    }

    turnOn(): void {
        this._isOn = true;
        console.log("แอร์ถูกเปิดแล้ว.");
    }
    turnOff(): void {
        this._isOn = false;
        console.log("แอร์ถูกปิดแล้ว.");
    }
    setTemperature(temp: number): void {
        if (temp < 16 || temp > 30) {
            console.log("อุณหภูมิที่ตั้งไม่ถูกต้อง! กรุณาตั้งค่าอุณหภูมิระหว่าง 16°C ถึง 30°C.");
            return;
        }   
    }
}

const ac = new AirConditioner(22);
console.log(`Current temperature: ${ac.temperature}°C`);
ac.turnOn();
ac.setTemperature(18);
ac.turnOff();