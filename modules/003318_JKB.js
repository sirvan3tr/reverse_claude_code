function JKB(A) {
    if ([...A].length > 1) return 2;
    let Q = A.codePointAt(0);
    if (Q === void 0) return 1;
    if (Qe8(Q) || Be8(Q)) return 2;
    return 1
}

