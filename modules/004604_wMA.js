function wMA(A) {
    let Q = "";
    if (Array.isArray(A)) {
        if (A.length !== 1) return;
        Q = A[0]
    } else if (typeof A === "string") Q = A;
    if (!Q.endsWith("/.default")) return Q;
    return Q.substr(0, Q.lastIndexOf("/.default"))
}

