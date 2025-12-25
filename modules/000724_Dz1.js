var Dz1 = U((dk0) => {
    Object.defineProperty(dk0, "__esModule", {
        value: !0
    });
    dk0.interval = void 0;
    var i_9 = WU(),
        n_9 = Kc();

    function a_9(A, Q) {
        if (A === void 0) A = 0;
        if (Q === void 0) Q = i_9.asyncScheduler;
        if (A < 0) A = 0;
        return n_9.timer(A, A, Q)
    }
    dk0.interval = a_9
});
