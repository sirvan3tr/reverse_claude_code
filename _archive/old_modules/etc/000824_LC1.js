var LC1 = U((Rg0) => {
    Object.defineProperty(Rg0, "__esModule", {
        value: !0
    });
    Rg0.shareReplay = void 0;
    var Jv9 = FgA(),
        Xv9 = ggA();

    function Iv9(A, Q, B) {
        var G, Z, Y, J, X = !1;
        if (A && typeof A === "object") G = A.bufferSize, J = G === void 0 ? 1 / 0 : G, Z = A.windowTime, Q = Z === void 0 ? 1 / 0 : Z, Y = A.refCount, X = Y === void 0 ? !1 : Y, B = A.scheduler;
        else J = A !== null && A !== void 0 ? A : 1 / 0;
        return Xv9.share({
            connector: function() {
                return new Jv9.ReplaySubject(J, Q, B)
            },
            resetOnError: !0,
            resetOnComplete: !1,
            resetOnRefCountZero: X
        })
    }
    Rg0.shareReplay = Iv9
});
