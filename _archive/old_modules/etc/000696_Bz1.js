var Bz1 = U((Gv0) => {
    Object.defineProperty(Gv0, "__esModule", {
        value: !0
    });
    Gv0.scheduleAsyncIterable = void 0;
    var GM9 = JZ(),
        Bv0 = cf();

    function ZM9(A, Q) {
        if (!A) throw Error("Iterable cannot be null");
        return new GM9.Observable(function(B) {
            Bv0.executeSchedule(B, Q, function() {
                var G = A[Symbol.asyncIterator]();
                Bv0.executeSchedule(B, Q, function() {
                    G.next().then(function(Z) {
                        if (Z.done) B.complete();
                        else B.next(Z.value)
                    })
                }, 0, !0)
            })
        })
    }
    Gv0.scheduleAsyncIterable = ZM9
});
