class vehicle {
    constructor(public brand: string, protected speed: number) {}
    public accelerate(amount: number): void {
        this.speed += amount;
        console.log(`${this.brand} accelerated to ${this.speed} km/h.`);
    }
}

class ElectricCar extends vehicle {
    private batteryLevel: number = 100;
    constructor(brand: string, speed: number) {
        super(brand, speed);
    }
    public override accelerate(amount: number): void {
        if (this.batteryLevel <= 0) {
            console.log(`${this.batteryLevel}.`);
            return;
        }
        super.accelerate(amount);
    }
}

const myCar = new ElectricCar("Tesla", 120);
myCar.accelerate(30); 
myCar.accelerate(50);

const car2 = new vehicle("Toyota", 80);
car2.accelerate(20);