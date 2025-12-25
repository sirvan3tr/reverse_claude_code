function o0A(A) {
    if (JMA(A)) {
        let Q = typeof A.name === "string",
            B = typeof A.message === "string";
        return Q && B
    }
    return !1
}
