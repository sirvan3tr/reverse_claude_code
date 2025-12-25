var Kc = U((uk0) => {
    Object.defineProperty(uk0, "__esModule", {
        value: !0
    });
    uk0.timer = void 0;
    var m_9 = JZ(),
        d_9 = WU(),
        p_9 = mEA(),
        c_9 = qgA();

    function l_9(A, Q, B) {
        if (A === void 0) A = 0;
        if (B === void 0) B = d_9.async;
        var G = -1;
        if (Q != null)
            if (p_9.isScheduler(Q)) B = Q;
            else G = Q;
        return new m_9.Observable(function(Z) {
            var Y = c_9.isValidDate(A) ? +A - B.now() : A;
            if (Y < 0) Y = 0;
            var J = 0;
            return B.schedule(function() {
                if (!Z.closed)
                    if (Z.next(J++), 0 <= G) this.schedule(void 0, G);
                    else Z.complete()
            }, Y)
        })
    }
    uk0.timer = l_9
});
