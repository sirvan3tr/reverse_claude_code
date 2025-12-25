var jAB = U((RAB) => {
    Object.defineProperty(RAB, "__esModule", {
        value: !0
    });
    RAB.NoopContextManager = void 0;
    var jS8 = aqA();
    class MAB {
        active() {
            return jS8.ROOT_CONTEXT
        }
        with(A, Q, B, ...G) {
            return Q.call(B, ...G)
        }
        bind(A, Q) {
            return Q
        }
        enable() {
            return this
        }
        disable() {
            return this
        }
    }
    RAB.NoopContextManager = MAB
});
