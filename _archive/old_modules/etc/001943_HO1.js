var HO1 = U((rZQ) => {
    Object.defineProperty(rZQ, "__esModule", {
        value: !0
    });
    var IO4 = G6(),
        bpA = CQ(),
        VO1 = uCA(),
        WO4 = 2000;

    function KO4(A) {
        bpA.consoleSandbox(() => {
            console.error(A)
        });
        let Q = IO4.getClient();
        if (Q === void 0) VO1.DEBUG_BUILD && bpA.logger.warn("No NodeClient was defined, we are exiting the process now."), global.process.exit(1);
        let B = Q.getOptions(),
            G = B && B.shutdownTimeout && B.shutdownTimeout > 0 && B.shutdownTimeout || WO4;
        Q.close(G).then((Z) => {
            if (!Z) VO1.DEBUG_BUILD && bpA.logger.warn("We reached the timeout for emptying the request buffer, still exiting now!");
            global.process.exit(1)
        }, (Z) => {
            VO1.DEBUG_BUILD && bpA.logger.error(Z)
        })
    }
    rZQ.logAndExitProcess = KO4
});
