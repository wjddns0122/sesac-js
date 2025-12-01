const Shape = require('./shape');

class Trapezium extends Shape {
    constructor(side, base2, height) {
        super("Trapezium");
        this.side = side;
        this.base2 = base2;
        this.height = height;
    }

    getArea() {
        return (this.side + this.base2) * this.height / 2;
    }
}

module.exports = Trapezium;