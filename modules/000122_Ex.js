function Ex(A, Q, B) {
    let {
        resolvedPath: G
    } = eX(A, Q);
    if (B.has(G)) return !0;
    return B.add(G), !1
}

