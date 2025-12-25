var cf = U((hy0) => {
    Object.defineProperty(hy0, "__esModule", {
        value: !0
    });
    hy0.executeSchedule = void 0;

    function fO9(A, Q, B, G, Z) {
        if (G === void 0) G = 0;
        if (Z === void 0) Z = !1;
        var Y = Q.schedule(function() {
            if (B(), Z) A.add(this.schedule(null, G));
            else this.unsubscribe()
        }, G);
        if (A.add(Y), !Z) return Y
    }
    hy0.executeSchedule = fO9
});
