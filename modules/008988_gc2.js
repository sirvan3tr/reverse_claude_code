function gc2(A) {
    if (A.includes("`")) return t6([A, "<", "/dev/null"]);
    let Q = sI(A);
    if (!Q.success) return t6([A, "<", "/dev/null"]);
    let B = Q.tokens,
        G = yr5(B);
    if (G <= 0) return t6([A, "<", "/dev/null"]);
    let Z = [...hc2(B, 0, G), "< /dev/null", ...hc2(B, G, B.length)];
    return t6([Z.join(" ")])
}

