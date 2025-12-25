function T89({
    onAddRules: A,
    onCancel: Q,
    ruleValues: B,
    ruleBehavior: G,
    initialContext: Z,
    setToolPermissionContext: Y
}) {
    let J = VFA.map(WO0),
        X = nW9.useCallback((W) => {
            if (W === "cancel") {
                Q();
                return
            } else if (VFA.includes(W)) {
                let K = W,
                    V = WW(Z, {
                        type: "addRules",
                        rules: B,
                        behavior: G,
                        destination: K
                    });
                $v({
                    type: "addRules",
                    rules: B,
                    behavior: G,
                    destination: K
                }), Y(V);
                let H = B.map((D) => ({
                    ruleValue: D,
                    ruleBehavior: G,
                    source: K
                }));
                A(H)
            }
        }, [A, Q, B, G, Z, Y]),
        I = `Add ${G} permission rule${B.length===1?"":"s"}`;
    return ZE.createElement(I6, {
        title: I,
        onCancel: Q,
        color: "permission"
    }, ZE.createElement(T, {
        flexDirection: "column",
        paddingX: 2
    }, B.map((W) => ZE.createElement(T, {
        flexDirection: "column",
        key: s5(W)
    }, ZE.createElement(C, {
        bold: !0
    }, s5(W)), ZE.createElement(tV1, {
        ruleValue: W
    })))), ZE.createElement(T, {
        flexDirection: "column",
        marginY: 1
    }, ZE.createElement(C, null, B.length === 1 ? "Where should this rule be saved?" : "Where should these rules be saved?"), ZE.createElement(x0, {
        options: J,
        onChange: X,
        onCancel: Q
    })))
}
