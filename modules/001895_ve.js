var ve = U((F7Q) => {
    Object.defineProperty(F7Q, "__esModule", {
        value: !0
    });
    var V$4 = (A, Q, B) => {
        try {
            if (PerformanceObserver.supportedEntryTypes.includes(A)) {
                let G = new PerformanceObserver((Z) => {
                    Q(Z.getEntries())
                });
                return G.observe(Object.assign({
                    type: A,
                    buffered: !0
                }, B || {})), G
            }
        } catch (G) {}
        return
    };
    F7Q.observe = V$4
});
