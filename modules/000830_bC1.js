var bC1 = U((Xu0) => {
    Object.defineProperty(Xu0, "__esModule", {
        value: !0
    });
    Xu0.throttleTime = void 0;
    var Zk9 = WU(),
        Yk9 = ugA(),
        Jk9 = Kc();

    function Xk9(A, Q, B) {
        if (Q === void 0) Q = Zk9.asyncScheduler;
        var G = Jk9.timer(A, Q);
        return Yk9.throttle(function() {
            return G
        }, B)
    }
    Xu0.throttleTime = Xk9
});
