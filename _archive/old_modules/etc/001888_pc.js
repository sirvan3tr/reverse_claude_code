var pc = U((x5Q) => {
    var {
        _optionalChain: S5Q
    } = CQ();
    Object.defineProperty(x5Q, "__esModule", {
        value: !0
    });

    function VC4(A) {
        let Q = S5Q([A, "call", (G) => G(), "access", (G) => G.getClient, "call", (G) => G(), "optionalAccess", (G) => G.getOptions, "call", (G) => G()]);
        return (S5Q([Q, "optionalAccess", (G) => G.instrumenter]) || "sentry") !== "sentry"
    }
    x5Q.shouldDisableAutoInstrumentation = VC4
});
