class Person {
    constructor(name) {
        this.name = name;
    }

    greet() {
        console.log(`안녕, 나는 ${this.name}이야`);
    }
}

class Employee extends Person {
    constructor(name, company) {
        super(name);
        this.company = company;
    }

    greet() {
        console.log(`안녕, 나는 ${this.name}이고. ${this.company}에서 일하고 있어.`);
    }
}

// module.exports 를 통해서, 내 파일 내에서 다른곳에서 가져다 쓸걸 알려줌
module.exports = Person;