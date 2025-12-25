var YJQ = U((ZJQ) => {
    Object.defineProperty(ZJQ, "__esModule", {
        value: !0
    });
    var QJQ = G6(),
        tR4 = CQ(),
        BJQ = "Debug",
        eR4 = (A = {}) => {
            let Q = {
                debugger: !1,
                stringify: !1,
                ...A
            };
            return {
                name: BJQ,
                setupOnce() {},
                setup(B) {
                    if (!B.on) return;
                    B.on("beforeSendEvent", (G, Z) => {
                        if (Q.debugger) debugger;
                        tR4.consoleSandbox(() => {
                            if (Q.stringify) {
                                if (console.log(JSON.stringify(G, null, 2)), Z && Object.keys(Z).length) console.log(JSON.stringify(Z, null, 2))
                            } else if (console.log(G), Z && Object.keys(Z).length) console.log(Z)
                        })
                    })
                }
            }
        },
        GJQ = QJQ.defineIntegration(eR4),
        A_4 = QJQ.convertIntegrationFnToClass(BJQ, GJQ);
    ZJQ.Debug = A_4;
    ZJQ.debugIntegration = GJQ
});
