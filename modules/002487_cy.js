function cy(A, Q) {
    return A.find((B) => B.includes(Q)) ?? null
}
