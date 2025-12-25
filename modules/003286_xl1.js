function xl1(A) {
    if (A.length <= 1) return A;
    let Q = [];
    for (let B of A) {
        if (dt8(B)) continue;
        if (pt8(Q, B)) continue;
        Q.push(B)
    }
    return Q
}

