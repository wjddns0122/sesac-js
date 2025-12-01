const person = require('./person');

class Parent extends person {
    constructor(name, age, gender, job) {
        super(name, age, gender);
        this.job = job;
    }

    say() {
        console.log(`나는 ${this.name}이고, ${this.age}살, ${this.job}입니다.`);
    }
}

module.exports = Parent;