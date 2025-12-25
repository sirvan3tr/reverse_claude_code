function z27(A) {
    let Q = A.map((B) => B.to?.uri).filter((B) => B);
    return new Set(Q).size
}
