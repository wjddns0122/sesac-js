const a = 5;
console.log(typeof a);      // number

const b = "hello";
console.log(typeof b);      // string

// Object 타입 = Wrapper Class (원시 타입을 감싸놓은)
const c = new Number(5);
const d = new Number(7);
console.log(typeof c);
console.log(c instanceof Number);
console.log(d instanceof Number);

const e = new String("Hello");
const f = new String("sdf")
console.log(typeof d);      // string