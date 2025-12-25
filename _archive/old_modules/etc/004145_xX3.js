function* xX3(A) {
    if (!A) return;
    if (LOB in A) {
        let {
            values: G,
            nulls: Z
        } = A;
        yield* G.entries();
        for (let Y of Z) yield [Y, null];
        return
    }
    let Q = !1,
        B;
    if (A instanceof Headers) B = A.entries();
    else if (ro1(A)) B = A;
    else Q = !0, B = Object.entries(A ?? {});
    for (let G of B) {
        let Z = G[0];
        if (typeof Z !== "string") throw TypeError("expected header name to be a string");
        let Y = ro1(G[1]) ? G[1] : [G[1]],
            J = !1;
        for (let X of Y) {
            if (X === void 0) continue;
            if (Q && !J) J = !0, yield [Z, null];
            yield [Z, X]
        }
    }
}
