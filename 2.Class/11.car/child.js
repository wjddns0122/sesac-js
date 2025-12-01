const person = require('./person');

class Child extends person {
    constructor(name, age, gender, school_year) {
        super(name, age, gender);
        this.school_year = school_year;
    }

    say() {
        console.log(`나는 ${this.name}이고, ${this.age}살, ${this.school_year}학년입니다.`);
    }
}

module.exports = Child;