function kt(A) {
    let Q = [],
        B = jA();
    Q.push(A);
    let {
        resolvedPath: G,
        isSymlink: Z
    } = eX(B, A);
    if (Z && G !== A) Q.push(G);
    return Q
}

