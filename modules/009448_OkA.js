function OkA(A, Q) {
    if (A.length <= Q) return A;
    let B = "/",
        G = "…",
        Z = A.split(B),
        Y = Z[0] || "",
        J = Z[Z.length - 1] || "";
    if (Z.length === 1) return A.substring(0, Q - G.length) + G;
    if (Y === "" && G.length + B.length + J.length >= Q) return `${B}${J.substring(0,Q-G.length-B.length)}${G}`;
    if (Y !== "" && G.length * 2 + B.length + J.length >= Q) return `${G}${B}${J.substring(0,Q-G.length*2-B.length)}${G}`;
    if (Z.length === 2) return `${Y.substring(0,Q-G.length-B.length-J.length)}${G}${B}${J}`;
    let X = Q - Y.length - J.length - G.length - 2 * B.length;
    if (X <= 0) return `${Y.substring(0,Math.max(0,Q-J.length-G.length-2*B.length))}${B}${G}${B}${J}`;
    let I = [];
    for (let W = Z.length - 2; W > 0; W--) {
        let K = Z[W];
        if (K && K.length + B.length <= X) I.unshift(K), X -= K.length + B.length;
        else break
    }
    if (I.length === 0) return `${Y}${B}${G}${B}${J}`;
    return `${Y}${B}${G}${B}${I.join(B)}${B}${J}`
}
