var Wj = U((Ky0) => {
    Object.defineProperty(Ky0, "__esModule", {
        value: !0
    });
    Ky0.empty = Ky0.EMPTY = void 0;
    var Wy0 = JZ();
    Ky0.EMPTY = new Wy0.Observable(function(A) {
        return A.complete()
    });

    function oL9(A) {
        return A ? rL9(A) : Ky0.EMPTY
    }
    Ky0.empty = oL9;

    function rL9(A) {
        return new Wy0.Observable(function(Q) {
            return A.schedule(function() {
                return Q.complete()
            })
        })
    }
});
