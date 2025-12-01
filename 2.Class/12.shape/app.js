const Square = require('./square');
const Triangle = require('./triangle');
const Trapezium = require('./trapezium');
const Circle = require('./circle');
const Star = require('./star');

const square = new Square(10);
const triangle = new Triangle(10, 20);
const trapezium = new Trapezium(10, 20, 30);
const circle = new Circle(3);
const star = new Star(5);

console.log("사각형의 넓이: ", square.getArea());   // 100
console.log("삼각형의 넓이: ", triangle.getArea());   // 100
console.log("사다리꼴의 넓이: ", trapezium.getArea());   // 450
console.log("원의 넓이: ", circle.getArea().toFixed(2));   // 28.26
console.log("별의 넓이: ", star.getArea());   // 43.01

//                           shape
//                           |
//            |         |         |         |         |    
//         square triangle    trapezium    circle    star