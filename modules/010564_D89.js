function D89(A, Q) {
    switch (Q) {
        case "none":
            return !1;
        case "number":
            return /^\d+$/.test(A);
        case "string":
            return !0;
        case "char":
            return A.length === 1;
        case "{}":
            return A === "{}";
        case "EOF":
            return A === "EOF";
        default:
            return !1
    }
}

