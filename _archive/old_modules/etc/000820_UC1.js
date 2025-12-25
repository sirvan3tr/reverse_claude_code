var UC1 = U((Cg0) => {
    Object.defineProperty(Cg0, "__esModule", {
        value: !0
    });
    Cg0.sampleTime = void 0;
    var cy9 = WU(),
        ly9 = hgA(),
        iy9 = Dz1();

    function ny9(A, Q) {
        if (Q === void 0) Q = cy9.asyncScheduler;
        return ly9.sample(iy9.interval(A, Q))
    }
    Cg0.sampleTime = ny9
});
