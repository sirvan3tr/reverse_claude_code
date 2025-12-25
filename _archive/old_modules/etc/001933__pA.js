var _pA = U((WZQ) => {
    Object.defineProperty(WZQ, "__esModule", {
        value: !0
    });
    var vN4 = LA("util"),
        RpA = G6(),
        JZQ = CQ(),
        XZQ = "Console",
        kN4 = () => {
            return {
                name: XZQ,
                setupOnce() {},
                setup(A) {
                    JZQ.addConsoleInstrumentationHandler(({
                        args: Q,
                        level: B
                    }) => {
                        if (RpA.getClient() !== A) return;
                        RpA.addBreadcrumb({
                            category: "console",
                            level: JZQ.severityLevelFromString(B),
                            message: vN4.format.apply(void 0, Q)
                        }, {
                            input: [...Q],
                            level: B
                        })
                    })
                }
            }
        },
        IZQ = RpA.defineIntegration(kN4),
        bN4 = RpA.convertIntegrationFnToClass(XZQ, IZQ);
    WZQ.Console = bN4;
    WZQ.consoleIntegration = IZQ
});
