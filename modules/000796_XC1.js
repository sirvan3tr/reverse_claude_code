var XC1 = U((fh0) => {
    Object.defineProperty(fh0, "__esModule", {
        value: !0
    });
    fh0.min = void 0;
    var dx9 = at(),
        px9 = vG();

    function cx9(A) {
        return dx9.reduce(px9.isFunction(A) ? function(Q, B) {
            return A(Q, B) < 0 ? Q : B
        } : function(Q, B) {
            return Q < B ? Q : B
        })
    }
    fh0.min = cx9
});
