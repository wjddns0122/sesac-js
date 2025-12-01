const Car = require('./car');

class SUV extends Car {
    constructor(brand, model, autopilot) {
        super(brand, model);
        this.autopilot = autopilot;
    }

    autoPilot() {
        if (this.autopilot == true) {
            console.log(`${this.brand} ${this.model}이 자율주행을 합니다.`)
        } else {
            console.log('자율주행 옵션이 구매되지 않았습니다. 900만원을 더 내세요!')
        }
    }
}

module.exports = SUV;