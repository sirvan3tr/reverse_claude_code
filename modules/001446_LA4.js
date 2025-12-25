function LA4(A, Q) {
    let B = Q.user.url;
    if (!B) return !1;
    let G = B.replace(/^https?:\/\//, "").replace(/^[^/]*\//, "/");
    if (A.test(B)) return !0;
    if (A.test(G)) return !0;
    return !1
}

