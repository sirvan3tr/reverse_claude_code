function XA2(A) {
    let Q = typeof A === "string" ? new URL(A) : new URL(A.href);
    return Q.hash = "", Q
}

