function _X9({
    pluginName: A,
    serverName: Q,
    configSchema: B,
    onSave: G,
    onCancel: Z
}) {
    let Y = Object.keys(B),
        [J, X] = TG.useState(0),
        [I, W] = TG.useState({}),
        [K, V] = TG.useState(""),
        H = Y[J],
        D = H ? B[H] : null,
        F = xQ(Z);
    if (x1((L, N) => {
            if (N.escape) {
                Z();
                return
            }
            if (N.tab && J < Y.length - 1) {
                if (H) W({
                    ...I,
                    [H]: K
                });
                X(J + 1), V("");
                return
            }
            if (N.return) {
                if (H) {
                    let M = {
                        ...I,
                        [H]: K
                    };
                    if (J === Y.length - 1) {
                        let R = {};
                        for (let j of Y) {
                            let P = M[j] || "",
                                b = B[j];
                            if (b?.type === "number") {
                                let S = Number(P);
                                R[j] = isNaN(S) ? P : S
                            } else if (b?.type === "boolean") R[j] = P.toLowerCase() === "true" || P === "1";
                            else R[j] = P
                        }
                        G(R)
                    } else W(M), X(J + 1), V("")
                }
                return
            }
            if (N.backspace || N.delete) {
                V(K.slice(0, -1));
                return
            }
            if (L && !N.ctrl && !N.meta) V(K + L)
        }), !D || !H) return null;
    let E = D.sensitive === !0,
        z = D.required === !0,
        $ = E ? "*".repeat(K.length) : K;
    return TG.default.createElement(T, {
        flexDirection: "column"
    }, TG.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        padding: 1,
        borderStyle: "round"
    }, TG.default.createElement(C, {
        bold: !0
    }, "Configure ", Q), TG.default.createElement(T, {
        marginLeft: 1
    }, TG.default.createElement(C, {
        dimColor: !0
    }, "Plugin: ", A)), TG.default.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, TG.default.createElement(C, {
        bold: !0
    }, D.title || H, z && TG.default.createElement(C, {
        color: "error"
    }, " *")), D.description && TG.default.createElement(C, {
        dimColor: !0
    }, D.description), TG.default.createElement(T, {
        marginTop: 1
    }, TG.default.createElement(C, null, G1.pointerSmall, " "), TG.default.createElement(C, null, $), TG.default.createElement(C, null, "█"))), TG.default.createElement(T, {
        marginTop: 1
    }, TG.default.createElement(C, {
        dimColor: !0
    }, "Field ", J + 1, " of ", Y.length)), J < Y.length - 1 && TG.default.createElement(T, null, TG.default.createElement(C, {
        dimColor: !0
    }, "Tab: Next field · Enter: Save and continue")), J === Y.length - 1 && TG.default.createElement(T, null, TG.default.createElement(C, {
        dimColor: !0
    }, "Enter: Save configuration"))), TG.default.createElement(T, {
        marginLeft: 3
    }, TG.default.createElement(C, {
        dimColor: !0
    }, F.pending ? TG.default.createElement(TG.default.Fragment, null, "Press ", F.keyName, " again to exit") : TG.default.createElement(TG.default.Fragment, null, "Esc to cancel"))))
}
