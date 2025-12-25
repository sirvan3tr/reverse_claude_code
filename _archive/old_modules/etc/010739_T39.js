function T39({
    feature: A,
    isUsed: Q,
    isFocused: B
}) {
    let G = Q ? G1.tick : G1.circle,
        Z = Q ? "success" : "inactive",
        Y = B ? "suggestion" : void 0;
    return pd.default.createElement(T, {
        flexDirection: "column"
    }, pd.default.createElement(T, {
        gap: 1
    }, pd.default.createElement(C, {
        color: Y
    }, B ? G1.pointer : " "), pd.default.createElement(C, {
        color: Z
    }, G), pd.default.createElement(C, {
        color: Y,
        bold: B
    }, A.name)), B && pd.default.createElement(T, {
        flexDirection: "column",
        marginLeft: 4
    }, pd.default.createElement(C, {
        dimColor: !0
    }, A.description), !Q && A.tryItPrompt && pd.default.createElement(C, {
        color: "warning",
        dimColor: !0
    }, "Try it: ", A.tryItPrompt)))
}
