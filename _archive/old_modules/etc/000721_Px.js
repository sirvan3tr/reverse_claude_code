var Px = U((Dk0) => {
    Object.defineProperty(Dk0, "__esModule", {
        value: !0
    });
    Dk0.mergeMap = void 0;
    var pR9 = nf(),
        cR9 = D8(),
        lR9 = L2(),
        iR9 = LgA(),
        nR9 = vG();

    function Hk0(A, Q, B) {
        if (B === void 0) B = 1 / 0;
        if (nR9.isFunction(Q)) return Hk0(function(G, Z) {
            return pR9.map(function(Y, J) {
                return Q(G, Y, Z, J)
            })(cR9.innerFrom(A(G, Z)))
        }, B);
        else if (typeof Q === "number") B = Q;
        return lR9.operate(function(G, Z) {
            return iR9.mergeInternals(G, Z, A, B)
        })
    }
    Dk0.mergeMap = Hk0
});
