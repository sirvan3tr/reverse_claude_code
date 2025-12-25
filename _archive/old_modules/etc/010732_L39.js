var L39 = O(() => {
    U39();
    VX1();
    ObA();
    j9A();
    EB();
    KZ();
    o0();
    qX();
    MbA = l(JA(), 1), q39 = {
        name: "context",
        description: "Visualize current context usage as a colored grid",
        isEnabled: () => !q9(),
        isHidden: !1,
        type: "local-jsx",
        userFacingName() {
            return this.name
        },
        async call(A, Q) {
            let {
                messages: B,
                getAppState: G,
                options: {
                    mainLoopModel: Z,
                    tools: Y
                }
            } = Q;
            v9("context");
            let J = QS(B),
                {
                    messages: X
                } = await Vd(J),
                I = process.stdout.columns || 80,
                W = await G(),
                K = await wF0(X, Z, async () => W.toolPermissionContext, Y, W.agentDefinitions, I, Q);
            return MbA.createElement(AFA, {
                onComplete: A
            }, MbA.createElement($39, {
                data: K
            }))
        }
    }, N39 = {
        type: "local",
        name: "context",
        supportsNonInteractive: !0,
        description: "Show current context usage",
        get isHidden() {
            return !q9()
        },
        isEnabled() {
            return q9()
        },
        userFacingName() {
            return "context"
        },
        async call(A, Q) {
            let {
                messages: B,
                getAppState: G,
                options: {
                    mainLoopModel: Z,
                    tools: Y,
                    agentDefinitions: J
                }
            } = Q, X = QS(B), {
                messages: I
            } = await Vd(X), W = await G(), K = await wF0(I, Z, async () => W.toolPermissionContext, Y, J, void 0, Q);
            return {
                type: "text",
                value: N47(K)
            }
        }
    }
});
