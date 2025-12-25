var fL1 = U((J7Q) => {
    Object.defineProperty(J7Q, "__esModule", {
        value: !0
    });
    var G7Q = G6(),
        Z7Q = CQ(),
        Y7Q = zU(),
        bL1 = aq();

    function aC4() {
        if (bL1.WINDOW.document) bL1.WINDOW.document.addEventListener("visibilitychange", () => {
            let A = G7Q.getActiveTransaction();
            if (bL1.WINDOW.document.hidden && A) {
                let {
                    op: B,
                    status: G
                } = G7Q.spanToJSON(A);
                if (Y7Q.DEBUG_BUILD && Z7Q.logger.log(`[Tracing] Transaction: cancelled -> since tab moved to the background, op: ${B}`), !G) A.setStatus("cancelled");
                A.setTag("visibilitychange", "document.hidden"), A.end()
            }
        });
        else Y7Q.DEBUG_BUILD && Z7Q.logger.warn("[Tracing] Could not set up background tab detection due to lack of global document")
    }
    J7Q.registerBackgroundTabDetection = aC4
});
