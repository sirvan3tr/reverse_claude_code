function QkA(A, Q, B) {
    if (Q < 0 || B.length === 0) return B.length > 0 ? 0 : -1;
    if (A.length === B.length && A.every((Z, Y) => Z.id === B[Y]?.id)) return Math.min(Q, B.length - 1);
    return 0
}

