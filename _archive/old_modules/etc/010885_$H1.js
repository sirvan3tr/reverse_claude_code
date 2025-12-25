function $H1({
    serverToolsCount: A,
    serverPromptsCount: Q,
    serverResourcesCount: B
}) {
    let G = [];
    if (A > 0) G.push("tools");
    if (B > 0) G.push("resources");
    if (Q > 0) G.push("prompts");
    return _bA.default.createElement(T, null, _bA.default.createElement(C, {
        bold: !0
    }, "Capabilities: "), _bA.default.createElement(C, {
        color: "text"
    }, G.length > 0 ? _bA.default.createElement(uB, null, G) : "none"))
}
