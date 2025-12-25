function wIA(A) {
    var Q, B;
    if (!A) return;
    let G;
    if (Ha(A)) G = (B = (Q = A._zod) === null || Q === void 0 ? void 0 : Q.def) === null || B === void 0 ? void 0 : B.shape;
    else G = A.shape;
    if (!G) return;
    if (typeof G === "function") try {
        return G()
    } catch (Z) {
        return
    }
    return G
}

