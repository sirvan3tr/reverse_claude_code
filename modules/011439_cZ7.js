function cZ7(A, Q) {
    if (A === 0 || !Q) return 0;
    if (A >= Q.p75) return 4;
    if (A >= Q.p50) return 3;
    if (A >= Q.p25) return 2;
    return 1
}

