function qA4(A, Q, B, G, Z, Y, J) {
    if (!Z && Y === void 0) return !0;
    if (!Z && Y === 0) return !1;
    let {
        hashValue: X
    } = Ie(A, B, G);
    if (!X) return !1;
    let I = VzA(Q, X, J || 1);
    if (I === null) return !1;
    return Z ? uuA(I, Z) : Y !== void 0 ? I <= Y : !0
}

