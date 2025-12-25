function mm5(A, Q) {
    let B = A.match(/^\s*sed\s+/);
    if (!B) return !1;
    let G = A.slice(B[0].length),
        Z = sI(G);
    if (!Z.success) return !1;
    let Y = Z.tokens,
        J = [];
    for (let W of Y)
        if (typeof W === "string" && W.startsWith("-") && W !== "--") J.push(W);
    if (!xk2(J, ["-n", "--quiet", "--silent", "-E", "--regexp-extended", "-r", "-z", "--zero-terminated", "--posix"])) return !1;
    let I = !1;
    for (let W of J) {
        if (W === "-n" || W === "--quiet" || W === "--silent") {
            I = !0;
            break
        }
        if (W.startsWith("-") && !W.startsWith("--") && W.includes("n")) {
            I = !0;
            break
        }
    }
    if (!I) return !1;
    if (Q.length === 0) return !1;
    for (let W of Q) {
        let K = W.split(";");
        for (let V of K)
            if (!dm5(V.trim())) return !1
    }
    return !0
}

