function iY0(A, Q) {
    if (Q) {
        let Z = parseInt(Q, 10);
        if (!isNaN(Z)) return Z * 1000
    }
    let B = Math.min(jX5 * Math.pow(2, A - 1), 32000),
        G = Math.random() * 0.25 * B;
    return B + G
}

