var QC1 = U((_h0) => {
    Object.defineProperty(_h0, "__esModule", {
        value: !0
    });
    _h0.max = void 0;
    var Lx9 = at(),
        Ox9 = vG();

    function Mx9(A) {
        return Lx9.reduce(Ox9.isFunction(A) ? function(Q, B) {
            return A(Q, B) > 0 ? Q : B
        } : function(Q, B) {
            return Q > B ? Q : B
        })
    }
    _h0.max = Mx9
});
