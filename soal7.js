let total = 0;
let teks = "";

for(let i = 1; i <= 5; i += 2){
    total += i;
    teks += i;
    if(i < 5){
        teks += " + ";
    }
}

console.log(teks + " = " + total);


let total1 = 0
let teks1 = ""
let j = 1

while (j <= 5) {
    total1 += j
    teks1 += j
    if (j < 5) {
        teks1 += " + "
    }
    j += 2
}

console.log(teks1 + " = " + total1)


let total2 = 0
let teks2 = ""
let k = 1

do {
    total2 += k
    teks2 += k
    if (k < 5) {
        teks2 += " + "
    }
    k += 2
} while (k <= 5)

console.log(teks2 + " = " + total2)
