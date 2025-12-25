function ZG(A, Q) {
    let B = A < 0 ? "-" : "",
        G = Math.abs(A).toString().padStart(Q, "0");
    return B + G
}
