function JJ7(A) {
    let Q = A.trim();
    if (!Q.endsWith("--help")) return !1;
    if (Q.includes('"') || Q.includes("'")) return !1;
    let B = sI(Q);
    if (!B.success) return !1;
    let G = B.tokens,
        Z = !1,
        Y = /^[a-zA-Z0-9]+$/;
    for (let J of G)
        if (typeof J === "string") {
            if (J.startsWith("-"))
                if (J === "--help") Z = !0;
                else return !1;
            else if (!Y.test(J)) return !1
        } return Z
}

