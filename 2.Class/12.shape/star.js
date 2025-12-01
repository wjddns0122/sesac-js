const Shape = require('./shape');

class Star extends Shape {
    constructor(side) {
        super("Star");
        this.side = side;
    }

    getArea() {
        return 5 * this.side * this.side / (4 * Math.tan(Math.PI / 5));
    }
}

module.exports = Star;