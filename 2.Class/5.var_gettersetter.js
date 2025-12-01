// 꼭 class만 객체가 아니고, 이렇게 변수에 {} 한것도 객체임...
const myVarObejct = {
    _age: 10,

    get age() {
        return this._age;
    },

    set age(newAge) {
        if (newAge > 0) {
            this._age = newAge;
        } else {
            console.log("나이는 0보다 커야 합니다.");
        }
    }
}

console.log(myVarObejct._age); // private 변수라서, 접근은 가능하지만, 하지마시오 라는 의미임
console.log(myVarObejct.age); // 이렇게 getter함수를 통해서 접근하시오
myVarObejct.age = 20;
console.log(myVarObejct.age);
myVarObejct.age = -10;