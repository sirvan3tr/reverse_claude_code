function Z27(A) {
    if (Array.isArray(A)) return A.map((Q) => {
        if (typeof Q === "string") return Q;
        return Q.value
    }).join(`

`);
    if (typeof A === "string") return A;
    if ("kind" in A) return A.value;
    return A.value
}

