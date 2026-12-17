let total = 0;
let teks = "";

for (let i = 1; i <= 5; i++) {
    teks += i + " "
    total += i;
}

console.log(teks + "= " + total);

let total1 = 0
let teks1 = ""
let j = 1

while (j <= 5) {
    teks1 += j + " "
    total1 += j
    j++
}

console.log(teks1 + "= " + total1)

let total2 = 0
let teks2 = ""
let k = 1

do {
    teks2 += k + " "
    total2 += k;
    k++;
} while (k <= 5)

console.log(teks2 + "= " + total2);

