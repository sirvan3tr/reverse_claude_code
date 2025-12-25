var ty0 = U((ry0) => {
    Object.defineProperty(ry0, "__esModule", {
        value: !0
    });
    ry0.scheduleArray = void 0;
    var sO9 = JZ();

    function tO9(A, Q) {
        return new sO9.Observable(function(B) {
            var G = 0;
            return Q.schedule(function() {
                if (G === A.length) B.complete();
                else if (B.next(A[G++]), !B.closed) this.schedule()
            })
        })
    }
    ry0.scheduleArray = tO9
});
