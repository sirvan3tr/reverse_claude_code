function i4(A, Q, B = !1) {
    let G = Q.seen.get(A);
    if (Q.override) {
        let X = Q.override?.(A, Q, G, B);
        if (X !== RT2) return X
    }
    if (G && !B) {
        let X = my5(G, Q);
        if (X !== void 0) return X
    }
    let Z = {
        def: A,
        path: Q.currentPath,
        jsonSchema: void 0
    };
    Q.seen.set(A, Z);
    let Y = GP2(A, A.typeName, Q),
        J = typeof Y === "function" ? i4(Y(), Q) : Y;
    if (J) py5(A, Q, J);
    if (Q.postProcess) {
        let X = Q.postProcess(J, A, Q);
        return Z.jsonSchema = J, X
    }
    return Z.jsonSchema = J, J
}
