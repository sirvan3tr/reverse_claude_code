function DQ4(A) {
    function Q(B, G, Z, Y) {
        let J = B[Y++];
        if (J === "__proto__") return !0;
        let X = Number.isFinite(+J),
            I = Y >= B.length;
        if (J = !J && o1.isArray(Z) ? Z.length : J, I) {
            if (o1.hasOwnProp(Z, J)) Z[J] = [Z[J], G];
            else Z[J] = G;
            return !X
        }
        if (!Z[J] || !o1.isObject(Z[J])) Z[J] = [];
        if (Q(B, G, Z[J], Y) && o1.isArray(Z[J])) Z[J] = HQ4(Z[J]);
        return !X
    }
    if (o1.isFormData(A) && o1.isFunction(A.entries)) {
        let B = {};
        return o1.forEachEntry(A, (G, Z) => {
            Q(VQ4(G), Z, B, 0)
        }), B
    }
    return null
}
