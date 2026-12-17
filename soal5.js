let total = 0;
let teks = "";

for (let i = 1; i <= 5; i++) {
    total += i
    teks += i
    if (i < 5) {
        teks += " + "
    }
}

console.log(teks + " = " + total);

let total1 = 0;
let teks1 = "";
let x = 1;

while (x <= 5) {
    total1 += x
    teks1 += x
    if (x < 5) {
        teks1 += " + "
    }
    x++;
}

console.log(teks1 + " = " + total1);

let total2 = 0
let teks2 = ""
let y = 1

do {
    total2 += y
    teks2 += y
    if (y < 5) {
        teks2 += " + "
    }
    y++
} while (y <= 5)

console.log(teks2 + " = " + total2)
