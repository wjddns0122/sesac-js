const NameGen = require('./NameGen');
const GenderGen = require('./GenderGen');
const BirthdateGen = require('./BirthdateGen');

const NameGen = new NameGen();
const newName = newGen.createName();

const genderGen = new GenderGen();
const newGender = genderGen.makeGender();

const BirthdateGen = new BirthdateGen();
const newBirthdate = BirthdateGen.generateBirthdate();