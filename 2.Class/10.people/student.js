const Person = require('./Person');

class Student extends Person {
    constructor(name, major) {
        super(name);
        this.major = major;
    }

    greet() {
        console.log(`안녕하세요, 나는 ${this.name}이고. ${this.major}에서 다니고 있어.`);
    }
}

module.exports = Student;
