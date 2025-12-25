var ZC1 = U((vh0) => {
    Object.defineProperty(vh0, "__esModule", {
        value: !0
    });
    vh0.mergeScan = void 0;
    var Tx9 = L2(),
        Px9 = LgA();

    function Sx9(A, Q, B) {
        if (B === void 0) B = 1 / 0;
        return Tx9.operate(function(G, Z) {
            var Y = Q;
            return Px9.mergeInternals(G, Z, function(J, X) {
                return A(Y, J, X)
            }, B, function(J) {
                Y = J
            }, !1, void 0, function() {
                return Y = null
            })
        })
    }
    vh0.mergeScan = Sx9
});
