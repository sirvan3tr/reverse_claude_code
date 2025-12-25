function spB(A) {
    var Q;
    if (Ha(A)) {
        let J = (Q = A._zod) === null || Q === void 0 ? void 0 : Q.def;
        if (J) {
            if (J.value !== void 0) return J.value;
            if (Array.isArray(J.values) && J.values.length > 0) return J.values[0]
        }
    }
    let G = A._def;
    if (G) {
        if (G.value !== void 0) return G.value;
        if (Array.isArray(G.values) && G.values.length > 0) return G.values[0]
    }
    let Z = A.value;
    if (Z !== void 0) return Z;
    return
}
