function Z39({
    context: A
}) {
    let [Q] = LQ(), [B, G] = r8.useState([]), [Z, Y] = r8.useState([]), J = A.options.ideInstallationStatus, [X] = A2();
    return r8.useEffect(() => {
        async function I() {
            let W = [V47(), H47({
                    appState: Q,
                    theme: X,
                    context: A
                })],
                K = await D47();
            G(W), Y(K)
        }
        I()
    }, [Q, X, J, A]), r8.createElement(T, {
        flexDirection: "column"
    }, r8.createElement(T, {
        flexDirection: "column",
        gap: 1,
        marginTop: 1
    }, B.map((I, W) => I.length > 0 && r8.createElement(T, {
        key: W,
        flexDirection: "column"
    }, I.map(({
        label: K,
        value: V
    }, H) => r8.createElement(T, {
        key: H,
        flexDirection: "row",
        gap: 1,
        flexShrink: 0
    }, K !== void 0 && r8.createElement(C, {
        bold: !0
    }, K, ":"), r8.createElement(F47, {
        value: V
    }))))), Z.length > 0 && r8.createElement(T, {
        flexDirection: "column",
        paddingBottom: 1
    }, r8.createElement(C, {
        bold: !0
    }, "System Diagnostics"), Z.map((I, W) => r8.createElement(T, {
        key: W,
        flexDirection: "row",
        gap: 1,
        paddingX: 1
    }, r8.createElement(C, {
        color: "error"
    }, G1.warning), typeof I === "string" ? r8.createElement(C, {
        wrap: "wrap"
    }, I) : I)))), r8.createElement(C, {
        dimColor: !0
    }, r8.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    })))
}
