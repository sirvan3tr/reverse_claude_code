var SJQ = U((PJQ) => {
    Object.defineProperty(PJQ, "__esModule", {
        value: !0
    });
    var cCA = G6(),
        _JQ = CQ(),
        L_4 = _JQ.GLOBAL_OBJ,
        jJQ = "ReportingObserver",
        RJQ = new WeakMap,
        O_4 = (A = {}) => {
            let Q = A.types || ["crash", "deprecation", "intervention"];

            function B(G) {
                if (!RJQ.has(cCA.getClient())) return;
                for (let Z of G) cCA.withScope((Y) => {
                    Y.setExtra("url", Z.url);
                    let J = `ReportingObserver [${Z.type}]`,
                        X = "No details available";
                    if (Z.body) {
                        let I = {};
                        for (let W in Z.body) I[W] = Z.body[W];
                        if (Y.setExtra("body", I), Z.type === "crash") {
                            let W = Z.body;
                            X = [W.crashId || "", W.reason || ""].join(" ").trim() || X
                        } else X = Z.body.message || X
                    }
                    cCA.captureMessage(`${J}: ${X}`)
                })
            }
            return {
                name: jJQ,
                setupOnce() {
                    if (!_JQ.supportsReportingObserver()) return;
                    new L_4.ReportingObserver(B, {
                        buffered: !0,
                        types: Q
                    }).observe()
                },
                setup(G) {
                    RJQ.set(G, !0)
                }
            }
        },
        TJQ = cCA.defineIntegration(O_4),
        M_4 = cCA.convertIntegrationFnToClass(jJQ, TJQ);
    PJQ.ReportingObserver = M_4;
    PJQ.reportingObserverIntegration = TJQ
});
