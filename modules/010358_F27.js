function F27(A) {
    let Q = A.map((B) => B.uri).filter((B) => B);
    return new Set(Q).size
}

