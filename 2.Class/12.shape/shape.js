class Shape {
    constructor(name) {
        this.name = name;
    }

    // getArea() {
    //     return 0;
    // }

    getArea() {     // 이걸 abstract class 처럼, abstract method처럼 나를 강제로 구현해주세요 
        throw new Error("나를 좀 구현해 주세요");
    }
}

module.exports = Shape;