const Shape = require('./shape');

class Triangle extends Shape {
    constructor(side, height) {
        super("Triangle");
        this.side = side;
        this.height = height;
    }

    getArea() {
        return this.side * this.height * 0.5;  // 매우 큰 숫자들에 대해서 overflow
        // return 0.5 * this.side * this.height; 고급 기술 인데, 각종 라이브러리 들에서 숫자를 먼저 곱하는 이유가 있음.. overflow를 최소화
    }
}

module.exports = Triangle;