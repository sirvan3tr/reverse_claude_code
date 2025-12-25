function Lw3(A, Q) {
    let B = Number(A) + Q * 24 * 60 * 60 * 1000;
    return Date.now() > B
}

