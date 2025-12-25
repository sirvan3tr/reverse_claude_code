function Jr5(A, Q) {
    if (!Q || Q.length === 0 || A === "") return;
    return Q.find((B) => B.toLowerCase().startsWith(A))
}

