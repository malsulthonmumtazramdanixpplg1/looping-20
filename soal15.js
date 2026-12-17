for (let x = 1; x <= 5; x++) {
    console.log(" ".repeat(5 - x) + "* ".repeat(x))
}

let y = 1;
while (y <= 5) {
    console.log(" ".repeat(5 - y) + "* ".repeat(y))
    y++;
}

let z = 1;
do {
    console.log(" ".repeat(5 - z) + "* ".repeat(z))
    z++;
} while (z <= 5);
