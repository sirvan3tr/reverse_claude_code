var UN1 = U((V4Q) => {
    Object.defineProperty(V4Q, "__esModule", {
        value: !0
    });
    var X4Q = LE(),
        I4Q = 1000;

    function W4Q() {
        return Date.now() / I4Q
    }

    function D54() {
        let {
            performance: A
        } = X4Q.GLOBAL_OBJ;
        if (!A || !A.now) return W4Q;
        let Q = Date.now() - A.now(),
            B = A.timeOrigin == null ? Q : A.timeOrigin;
        return () => {
            return (B + A.now()) / I4Q
        }
    }
    var K4Q = D54(),
        F54 = K4Q;
    V4Q._browserPerformanceTimeOriginMode = void 0;
    var E54 = (() => {
        let {
            performance: A
        } = X4Q.GLOBAL_OBJ;
        if (!A || !A.now) {
            V4Q._browserPerformanceTimeOriginMode = "none";
            return
        }
        let Q = 3600000,
            B = A.now(),
            G = Date.now(),
            Z = A.timeOrigin ? Math.abs(A.timeOrigin + B - G) : Q,
            Y = Z < Q,
            J = A.timing && A.timing.navigationStart,
            I = typeof J === "number" ? Math.abs(J + B - G) : Q,
            W = I < Q;
        if (Y || W)
            if (Z <= I) return V4Q._browserPerformanceTimeOriginMode = "timeOrigin", A.timeOrigin;
            else return V4Q._browserPerformanceTimeOriginMode = "navigationStart", J;
        return V4Q._browserPerformanceTimeOriginMode = "dateNow", G
    })();
    V4Q.browserPerformanceTimeOrigin = E54;
    V4Q.dateTimestampInSeconds = W4Q;
    V4Q.timestampInSeconds = K4Q;
    V4Q.timestampWithMs = F54
});
