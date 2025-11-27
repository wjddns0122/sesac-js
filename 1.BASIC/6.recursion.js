// 재귀 함수
function myFunction() {
    console.log("hello");
    myFunction();
}

function factorial(n) {
    if (n == 1) return n;
    return result = n * factorial(n - 1);
}

console.log(factorial(5));

function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n-1) + fibonacci(n-2);
}

console.log(fibonacci(5));
console.log(fibonacci(10));