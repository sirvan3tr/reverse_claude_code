function AmA(A, Q) {
    if (Array.isArray(A)) return A.some((B) => Q.includes(B));
    return Q.includes(A)
}

