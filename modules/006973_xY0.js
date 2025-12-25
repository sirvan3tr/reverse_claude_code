function xY0(A, Q, B = 0) {
    if (Q === void 0) return A.slice(B);
    return A.slice(B, B + Q)
}

