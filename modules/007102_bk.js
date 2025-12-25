function bk(A, Q, B, G, Z = 0, Y) {
    if (B.has(A) || Z >= MI5) return [];
    let {
        resolvedPath: J,
        isSymlink: X
    } = eX(jA(), A);
    if (B.add(A), X) B.add(J);
    let I = gY2(A, Q);
    if (!I || !I.content.trim()) return [];
    if (Y) I.parent = Y;
    let W = [];
    W.push(I);
    let K = OI5(I.content, J);
    for (let V of K) {
        if (!hY2(V) && !G) continue;
        let D = bk(V, Q, B, G, Z + 1, A);
        W.push(...D)
    }
    return W
}

