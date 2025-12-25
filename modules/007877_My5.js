function My5(A, Q) {
    let B = HT2.get(A);
    if (B === void 0) B = FT2(Q), HT2.set(A, B);
    return B
}

