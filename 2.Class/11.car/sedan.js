const Car = require('./car');

class Sedan extends Car {
    constructor(brand, model, color) {
        super(brand, model);
        this.color = color;
    }

    say() {
        console.log(`나는 ${this.color}색 ${this.brand} ${this.model}이야`);
    }
}

module.exports = Sedan;