class Car {
    constructor(name) {
        this.name = name;
    }
}

class Person {
    constructor(name) {
        this.name = name;
    }

    toString() {  // 이 함수를 오버라이딩 하면?? 그럼 나를 문자열로 출력할 수 있음
        return `나의 이름은: ${this.name}`;
    }
}

const myCar = new Car("테슬라");
const myPerson = new Person("나");

console.log(myCar);
console.log(`나의 사용자는 ${myCar} 입니다.`)
console.log(`나는 ${myPerson} 입니다.`)
console.log(`나는 ${myPerson.name} 입니다.`)


/// 객체 정의하는것 class 대문자 객체명 {}
// 객체를 확장하는것 class 객체명ㅇ extends 부모 extends 조상 {} 이건 아님

// class 부모 extends 조상 {}
// class 객체명 extends 부모 {}

// 객체를 내보내고 불러오는것 module.exports = 객체명;
// const 객체명 = require('./경로');