for (let x = 1; x <= 9; x++) {
    let jumlah = x === 5 ? 8 : (x < 5 ? x : 10 - x);
    console.log("*".repeat(jumlah));
}