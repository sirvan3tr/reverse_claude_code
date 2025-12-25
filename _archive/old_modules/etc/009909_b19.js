function b19(A, Q) {
    let B = vI(A, Q?.in);
    return B.setFullYear(B.getFullYear(), 0, 1), B.setHours(0, 0, 0, 0), B
}
