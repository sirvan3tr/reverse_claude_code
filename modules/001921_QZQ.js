var QZQ = U((AZQ) => {
    var {
        _optionalChain: UN4
    } = CQ();
    Object.defineProperty(AZQ, "__esModule", {
        value: !0
    });
    var tGQ = LA("domain"),
        ge = G6();

    function eGQ() {
        return tGQ.active
    }

    function wN4() {
        let A = eGQ();
        if (!A) return;
        return ge.ensureHubOnCarrier(A), ge.getHubFromCarrier(A)
    }

    function qN4(A) {
        let Q = {};
        return ge.ensureHubOnCarrier(Q, A), ge.getHubFromCarrier(Q)
    }

    function NN4(A, Q) {
        let B = eGQ();
        if (B && UN4([Q, "optionalAccess", (J) => J.reuseExisting])) return A();
        let G = tGQ.create(),
            Z = B ? ge.getHubFromCarrier(B) : void 0,
            Y = qN4(Z);
        return ge.setHubOnCarrier(G, Y), G.bind(() => {
            return A()
        })()
    }

    function LN4() {
        ge.setAsyncContextStrategy({
            getCurrentHub: wN4,
            runWithAsyncContext: NN4
        })
    }
    AZQ.setDomainAsyncContextStrategy = LN4
});
