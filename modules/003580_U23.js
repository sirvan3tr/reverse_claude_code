function U23(A) {
    if (typeof A !== "string") throw Error("string expected");
    A = l3.normalize(A), A = A.replace(/\\/g, "/");
    let Q = !1;
    if (A.startsWith("//")) Q = !0;
    let B = /\/\//;
    while (A.match(B)) A = A.replace(B, "/");
    if (Q) A = "/" + A;
    return A
}

