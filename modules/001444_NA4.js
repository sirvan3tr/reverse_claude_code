function NA4(A, Q) {
    let B = A.key,
        G = Q.global.overrides;
    if (G && G[B]) {
        if (A = Object.assign({}, A, G[B]), typeof A.url === "string") A.url = SU1(A.url)
    }
    return A
}

