function rd2(A) {
    if (A.type === "string") {
        if (!ha5(A)) return;
        let {
            description: Q,
            example: B
        } = ba5[A.format] || {};
        return `${Q}, e.g. ${B}`
    }
    if (A.type === "number" || A.type === "integer") {
        let Q = A.type === "integer",
            B = (G) => Number.isInteger(G) && !Q ? `${G}.0` : String(G);
        if (A.minimum !== void 0 && A.maximum !== void 0) return `(${A.type} between ${B(A.minimum)} and ${B(A.maximum)})`;
        else if (A.minimum !== void 0) return `(${A.type} >= ${B(A.minimum)})`;
        else if (A.maximum !== void 0) return `(${A.type} <= ${B(A.maximum)})`;
        else {
            let G = A.type === "integer" ? "42" : "3.14";
            return `(${A.type}, e.g. ${G})`
        }
    }
    return
}
