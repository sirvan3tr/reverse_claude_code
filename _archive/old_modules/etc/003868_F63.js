function F63(A, Q) {
    let B = A.indexOf(Q);
    if (B !== -1) return [A.substring(0, B), Q, A.substring(B + Q.length)];
    return [A, "", ""]
}
