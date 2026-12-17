for (let x = 1; x <= 9; x++) {
    let n = x <= 5 ? x : 10 - x;
    console.log(" ".repeat(5 - n) + "* ".repeat(n))
}

let y = 1;
while (y <= 9) {
    let n = y <= 5 ? y : 10 - y;
    console.log(" ".repeat(5 - n) + "* ".repeat(n))
    y++;
}

let z = 1;
do {
    let n = z <= 5 ? z : 10 - z;
    console.log(" ".repeat(5 - n) + "* ".repeat(n))
    z++;
} while (z <= 9);
