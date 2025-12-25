var $z1 = U((Tb0) => {
    Object.defineProperty(Tb0, "__esModule", {
        value: !0
    });
    Tb0.auditTime = void 0;
    var dj9 = WU(),
        pj9 = MgA(),
        cj9 = Kc();

    function lj9(A, Q) {
        if (Q === void 0) Q = dj9.asyncScheduler;
        return pj9.audit(function() {
            return cj9.timer(A, Q)
        })
    }
    Tb0.auditTime = lj9
});
