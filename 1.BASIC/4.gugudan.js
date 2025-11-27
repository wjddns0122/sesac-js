function gugudan(dan) {
    for (let i = 2; i < 10; i++) {
        console.log(`${dan} * ${i} = ${dan * i}`)
    }
}

gugudan(2);
gugudan(3);

for (let dan = 5; dan <= 7; dan++) {
    for (let i = 1; i < 10; i++) {
        console.log(`${dan} * ${i} = ${dan * i}`)
    }
}