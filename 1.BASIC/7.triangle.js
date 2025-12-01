function leftTriangle(num_of_rows) {
    for (let i = 1; i <= num_of_rows; i++) {
        console.log("*".repeat(i));
    }
}

leftTriangle(5);

function rightTriangle(num_of_rows) {
    for (let i = 1; i <= num_of_rows; i++) {
        console.log(" ".repeat(num_of_rows - i) + "*".repeat(i));
    }
}

rightTriangle(5);
