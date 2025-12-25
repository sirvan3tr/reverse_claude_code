function u29({
    pluginName: A,
    pluginDescription: Q,
    fileExtension: B,
    onResponse: G
}) {
    let Z = S6.useRef(G);
    Z.current = G, S6.useEffect(() => {
        let X = setTimeout(() => {
            Z.current("no")
        }, tQ7);
        return () => clearTimeout(X)
    }, []);

    function Y(X) {
        switch (X) {
            case "yes":
                G("yes");
                break;
            case "no":
                G("no");
                break;
            case "never":
                G("never");
                break;
            case "disable":
                G("disable");
                break
        }
    }
    return S6.createElement(WJ, {
        title: "LSP Plugin Recommendation"
    }, S6.createElement(T, {
        flexDirection: "column",
        paddingX: 2,
        paddingY: 1
    }, S6.createElement(T, {
        marginBottom: 1
    }, S6.createElement(C, {
        dimColor: !0
    }, "LSP provides code intelligence like go-to-definition and error checking")), S6.createElement(T, null, S6.createElement(C, {
        dimColor: !0
    }, "Plugin:"), S6.createElement(C, null, " ", A)), Q && S6.createElement(T, null, S6.createElement(C, {
        dimColor: !0
    }, Q)), S6.createElement(T, null, S6.createElement(C, {
        dimColor: !0
    }, "Triggered by:"), S6.createElement(C, null, " ", B, " files")), S6.createElement(T, {
        marginTop: 1
    }, S6.createElement(C, null, "Would you like to install this LSP plugin?")), S6.createElement(T, null, S6.createElement(x0, {
        options: [{
            label: S6.createElement(C, null, "Yes, install ", S6.createElement(C, {
                bold: !0
            }, A)),
            value: "yes"
        }, {
            label: "No, not now",
            value: "no"
        }, {
            label: S6.createElement(C, null, "Never for ", S6.createElement(C, {
                bold: !0
            }, A)),
            value: "never"
        }, {
            label: "Disable all LSP recommendations",
            value: "disable"
        }],
        onChange: Y,
        onCancel: () => G("no")
    }))))
}
