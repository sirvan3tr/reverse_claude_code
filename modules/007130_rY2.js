function rY2(A, Q) {
    let B = Object.create(null),
        G = 0;
    for (let Z of A) {
        let Y = Q(Z, G++);
        if (B[Y] === void 0) B[Y] = [];
        B[Y].push(Z)
    }
    return B
}

