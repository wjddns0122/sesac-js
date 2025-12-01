// Car를 상속받은 sedan, SUV도 있음

const SUV = require('./suv');
const Sedan = require('./sedan');
const Parent = require('./parent');
const Child = require('./child');
const Car = require('./car');

const dadCar = new SUV("테슬라", "Model X", false);
dadCar.autoPilot();

const dadCar2 = new SUV("테슬라", "Model X", true);
dadCar2.autoPilot();

// Person을 상속받은 Parent, child 가 있음
const dad = new Parent('빌게이츠', 40, '남성', '회사원');
const son = new Child('주니어빌', 20, '남성', '대학교 1학년');

dad.say();
son.say();

console.log("나는 무엇인가: ", dadCar instanceof Car);
console.log("나는 무엇인가: ", dadCar instanceof Sedan);
console.log("나는 무엇인가: ", dadCar instanceof SUV);

// 사람이 차를 타는 함수 구현
dad.getInCar(dadCar);
// son.getInCar(sonCar);

// // 차에는 움직이는 함수 구현
// dadCar.start();
// dadCar.autopilot('미술관');
// son.playInCar();
// dadCar.stop();