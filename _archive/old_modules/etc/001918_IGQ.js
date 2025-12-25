var IGQ = U((XGQ) => {
    Object.defineProperty(XGQ, "__esModule", {
        value: !0
    });
    var yCA = CQ(),
        JGQ = zU(),
        vCA = aq();

    function Rw4(A, Q = !0, B = !0) {
        if (!vCA.WINDOW || !vCA.WINDOW.location) {
            JGQ.DEBUG_BUILD && yCA.logger.warn("Could not initialize routing instrumentation due to invalid location");
            return
        }
        let G = vCA.WINDOW.location.href,
            Z;
        if (Q) Z = A({
            name: vCA.WINDOW.location.pathname,
            startTimestamp: yCA.browserPerformanceTimeOrigin ? yCA.browserPerformanceTimeOrigin / 1000 : void 0,
            op: "pageload",
            origin: "auto.pageload.browser",
            metadata: {
                source: "url"
            }
        });
        if (B) yCA.addHistoryInstrumentationHandler(({
            to: Y,
            from: J
        }) => {
            if (J === void 0 && G && G.indexOf(Y) !== -1) {
                G = void 0;
                return
            }
            if (J !== Y) {
                if (G = void 0, Z) JGQ.DEBUG_BUILD && yCA.logger.log(`[Tracing] Finishing current transaction with op: ${Z.op}`), Z.end();
                Z = A({
                    name: vCA.WINDOW.location.pathname,
                    op: "navigation",
                    origin: "auto.navigation.browser",
                    metadata: {
                        source: "url"
                    }
                })
            }
        })
    }
    XGQ.instrumentRoutingWithDefaults = Rw4
});
