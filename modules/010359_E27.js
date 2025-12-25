function E27(A) {
    let Q = A.map((B) => B.from?.uri).filter((B) => B);
    return new Set(Q).size
}

