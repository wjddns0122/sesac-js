// Shape 이라는 제너릭(Generic) 클래스를 정의해서.. 넓이를 구하게 한다.
class Shape {
    getArea() {
        return 0;
    }
}

class Triangle extends Shape {
    constructor(base, height) {
        super();
        this.base = base;
        this.height = height;
    }

    getArea() {
        return 0.5 * this.base * this.height;
    }
}

class Square extends Shape {
    constructor(sideLength) {
        super(); // this는 나 , super는 부모
        this.length = sideLength;
    }

    getArea() {
        return this.length * this.length;
    }
}

const mySquare = new Square(5);
console.log("정사각형의 넓이는: ", mySquare.getArea());

const myTriangle = new Triangle(5, 2);
console.log("삼각형의 넓이는: ", myTriangle.getArea());