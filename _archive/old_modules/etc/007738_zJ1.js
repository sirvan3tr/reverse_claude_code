function zJ1({
    onComplete: A,
    errorsToIgnore: Q = new Set
}) {
    let [B, G] = dK.useState(null), [Z, Y] = dK.useState(!1), J = dK.useCallback(async () => {
        let H = await FH0(),
            D = new Set(Array.from(H).filter((F) => !Q.has(F)));
        if (D.size === 0) {
            A();
            return
        }
        if (D.has("needsLogin")) G("needsLogin");
        else if (D.has("needsGitStash")) G("needsGitStash")
    }, [A, Q]);
    dK.useEffect(() => {
        J()
    }, [J]);
    let X = dK.useCallback(() => {
            c6(0)
        }, []),
        I = dK.useCallback(() => {
            Y(!1), J()
        }, [J]),
        W = dK.useCallback(() => {
            Y(!0)
        }, [Y]),
        K = dK.useCallback((H) => {
            if (H === "login") W();
            else X()
        }, [W, X]),
        V = dK.useCallback(() => {
            J()
        }, [J]);
    if (!B) return null;
    switch (B) {
        case "needsGitStash":
            return dK.default.createElement(Xj2, {
                onStashAndContinue: V,
                onCancel: X
            });
        case "needsLogin": {
            if (Z) return dK.default.createElement(Fr, {
                onDone: I,
                mode: "login",
                forceLoginMethod: "claudeai"
            });
            return dK.default.createElement(I6, {
                title: "Log in to Claude",
                onCancel: X,
                borderDimColor: !0
            }, dK.default.createElement(T, {
                flexDirection: "column"
            }, dK.default.createElement(C, {
                dimColor: !0
            }, "Teleport requires a Claude.ai account."), dK.default.createElement(C, {
                dimColor: !0
            }, "Your Claude Pro/Max subscription will be used by Claude Code.")), dK.default.createElement(x0, {
                options: [{
                    label: "Login with Claude account",
                    value: "login"
                }, {
                    label: "Exit",
                    value: "exit"
                }],
                onChange: K,
                onCancel: X
            }))
        }
    }
}
