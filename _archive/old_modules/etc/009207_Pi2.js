var Pi2 = U((ji2) => {
    Object.defineProperty(ji2, "__esModule", {
        value: !0
    });
    ji2.pickBy = void 0;
    var Zt5 = function(A, Q) {
        return Object.keys(A).filter(function(B) {
            return Q(B, A[B])
        }).reduce(function(B, G) {
            return B[G] = A[G], B
        }, {})
    };
    ji2.pickBy = Zt5
});
