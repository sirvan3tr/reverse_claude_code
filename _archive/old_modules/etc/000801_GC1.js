var GC1 = U((xh0) => {
    Object.defineProperty(xh0, "__esModule", {
        value: !0
    });
    xh0.mergeMapTo = void 0;
    var Sh0 = Px(),
        _x9 = vG();

    function jx9(A, Q, B) {
        if (B === void 0) B = 1 / 0;
        if (_x9.isFunction(Q)) return Sh0.mergeMap(function() {
            return A
        }, Q, B);
        if (typeof Q === "number") B = Q;
        return Sh0.mergeMap(function() {
            return A
        }, B)
    }
    xh0.mergeMapTo = jx9
});
