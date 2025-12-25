function Sk2(A, Q, B, G) {
    let Z = G?.allowFileWrites ?? !1;
    if (!Z && B) return !1;
    let Y = A.match(/^\s*sed\s+/);
    if (!Y) return !1;
    let J = A.slice(Y[0].length),
        X = sI(J);
    if (!X.success) return !1;
    let I = X.tokens,
        W = [];
    for (let N of I)
        if (typeof N === "string" && N.startsWith("-") && N !== "--") W.push(N);
    let K = ["-E", "--regexp-extended", "-r", "--posix"];
    if (Z) K.push("-i", "--in-place");
    if (!xk2(W, K)) return !1;
    if (Q.length !== 1) return !1;
    let V = Q[0].trim();
    if (!V.startsWith("s")) return !1;
    let H = V.match(/^s\/(.*?)$/);
    if (!H) return !1;
    let D = H[1],
        F = 0,
        E = -1,
        z = 0;
    while (z < D.length) {
        if (D[z] === "\\") {
            z += 2;
            continue
        }
        if (D[z] === "/") F++, E = z;
        z++
    }
    if (F !== 2) return !1;
    let $ = D.slice(E + 1);
    if (!/^[gpimIM]*[1-9]?[gpimIM]*$/.test($)) return !1;
    return !0
}

