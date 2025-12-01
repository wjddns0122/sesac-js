const Shape = require('./shape');
const PI = 3.14;

class Circle extends Shape {
    constructor(side) {
        super("Circle");
        this.side = side;
    }

    getArea() {
        return PI * this.side * this.side;
    }
}

module.exports = Circle;