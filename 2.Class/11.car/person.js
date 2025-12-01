const Car = require('./car');

class Person {
    constructor(name, age, gender) {
        this.name = name;
        this.age = age;
        this.gender = gender;
    }

    greet() {
        console.log(`안녕, 나는 ${this.age}살, ${this.gender}이고, ${this.name}이야`);
    }

    // JS는 동적 타입언어라서 Getincar(car) <-- car가 뭔데?:마음대로 넣으세요?
    // Java는 getInCar(Car car) <-- 변수의 타입 지정.. 무조건 Car만 올 수 있음
    // TS는 getInCar(car: Car) <-- Ts는 딱딱한 언어 .. 동적 ㅇ타입 언어 xx
    // TS 에서도 동적타입 언어 가능.. getInCar(car: any)  이렇게 하지 마세요!!!!!!!!
    getInCar(car) {
        if (car instanceof Car) {
            console.log(`나는 ${this.name}이고 ${car.brand} ${car.model}에 타고 있습니다.`);
        } else {
            console.log("올바른 자동차를 입력해주세요");
        }
    }
}


// module.exports 를 통해서, 내 파일 내에서 다른곳에서 가져다 쓸걸 알려줌
module.exports = Person;