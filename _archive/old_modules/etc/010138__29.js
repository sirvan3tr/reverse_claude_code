function _29() {
    let {
        addNotification: A
    } = l8(), [, Q] = LQ(), [B, G] = dV.useState(!0), Z = dV.useRef(new Set), Y = dV.useCallback((X, I) => {
        let W = `${X}:${I}`;
        if (Z.current.has(W)) return;
        Z.current.add(W), k(`LSP error: ${X} - ${I}`), Q((V) => {
            let H = new Set(V.plugins.errors.map((F) => {
                    if (F.type === "generic-error") return `generic-error:${F.source}:${F.error}`;
                    return `${F.type}:${F.source}`
                })),
                D = `generic-error:${X}:${I}`;
            if (H.has(D)) return V;
            return {
                ...V,
                plugins: {
                    ...V.plugins,
                    errors: [...V.plugins.errors, {
                        type: "generic-error",
                        source: X,
                        error: I
                    }]
                }
            }
        });
        let K = X.startsWith("plugin:") ? X.split(":")[1] ?? X : X;
        A({
            key: `lsp-error-${X}`,
            jsx: dV.createElement(dV.Fragment, null, dV.createElement(C, {
                color: "error"
            }, "LSP for ", K, " failed"), dV.createElement(C, {
                dimColor: !0
            }, " · /plugin for details")),
            priority: "medium",
            timeoutMs: 8000
        })
    }, [A, Q]), J = dV.useCallback(() => {
        let X = EKA();
        if (X.status === "failed") {
            Y("lsp-manager", X.error.message), G(!1);
            return
        }
        if (X.status === "pending" || X.status === "not-started") return;
        let I = _m();
        if (I) {
            let W = I.getAllServers();
            for (let [K, V] of W)
                if (V.state === "error" && V.lastError) Y(K, V.lastError.message)
        }
    }, [Y]);
    s7(J, B ? mQ7 : null), dV.useEffect(() => {
        J()
    }, [J])
}
