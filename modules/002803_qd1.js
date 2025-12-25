var qd1 = U((rAB) => {
    Object.defineProperty(rAB, "__esModule", {
        value: !0
    });
    rAB.NoopTracer = void 0;
    var Ax8 = rqA(),
        aAB = $d1(),
        Ud1 = OsA(),
        Qx8 = MsA(),
        wd1 = Ax8.ContextAPI.getInstance();
    class oAB {
        startSpan(A, Q, B = wd1.active()) {
            if (Boolean(Q === null || Q === void 0 ? void 0 : Q.root)) return new Ud1.NonRecordingSpan;
            let Z = B && (0, aAB.getSpanContext)(B);
            if (Bx8(Z) && (0, Qx8.isSpanContextValid)(Z)) return new Ud1.NonRecordingSpan(Z);
            else return new Ud1.NonRecordingSpan
        }
        startActiveSpan(A, Q, B, G) {
            let Z, Y, J;
            if (arguments.length < 2) return;
            else if (arguments.length === 2) J = Q;
            else if (arguments.length === 3) Z = Q, J = B;
            else Z = Q, Y = B, J = G;
            let X = Y !== null && Y !== void 0 ? Y : wd1.active(),
                I = this.startSpan(A, Z, X),
                W = (0, aAB.setSpan)(X, I);
            return wd1.with(W, J, void 0, I)
        }
    }
    rAB.NoopTracer = oAB;

    function Bx8(A) {
        return typeof A === "object" && typeof A.spanId === "string" && typeof A.traceId === "string" && typeof A.traceFlags === "number"
    }
});
