var wb0 = U(($b0) => {
    Object.defineProperty($b0, "__esModule", {
        value: !0
    });
    $b0.range = void 0;
    var Lj9 = JZ(),
        Oj9 = Wj();

    function Mj9(A, Q, B) {
        if (Q == null) Q = A, A = 0;
        if (Q <= 0) return Oj9.EMPTY;
        var G = Q + A;
        return new Lj9.Observable(B ? function(Z) {
            var Y = A;
            return B.schedule(function() {
                if (Y < G) Z.next(Y++), this.schedule();
                else Z.complete()
            })
        } : function(Z) {
            var Y = A;
            while (Y < G && !Z.closed) Z.next(Y++);
            Z.complete()
        })
    }
    $b0.range = Mj9
});
