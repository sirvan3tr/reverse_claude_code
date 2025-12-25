var kz1 = U((Ef0) => {
    Object.defineProperty(Ef0, "__esModule", {
        value: !0
    });
    Ef0.count = void 0;
    var $P9 = at();

    function UP9(A) {
        return $P9.reduce(function(Q, B, G) {
            return !A || A(B, G) ? Q + 1 : Q
        }, 0)
    }
    Ef0.count = UP9
});
