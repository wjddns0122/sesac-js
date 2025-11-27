let result = 0;

function sum_to_100(num) {
    for (let i = 1; i <= num; i++) {
        result = result + i;
    }
    console.log(result);
}

function sum_to_number_guess(max) {
    sum = (max * (max + 1)) / 2;

    console.log(`1부터 ${max}까지의 합은: ${sum}`);
}

console.time("sum-to-100");
sum_to_100(100);
console.timeEnd("sum-to-100");
