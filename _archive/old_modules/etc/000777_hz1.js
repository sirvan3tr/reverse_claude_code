var hz1 = U((vf0) => {
    Object.defineProperty(vf0, "__esModule", {
        value: !0
    });
    vf0.delay = void 0;
    var iP9 = WU(),
        nP9 = SgA(),
        aP9 = Kc();

    function oP9(A, Q) {
        if (Q === void 0) Q = iP9.asyncScheduler;
        var B = aP9.timer(A, Q);
        return nP9.delayWhen(function() {
            return B
        })
    }
    vf0.delay = oP9
});
