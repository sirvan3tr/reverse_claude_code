function d49(A) {
    let {
        matches: Q
    } = A;
    if (Q.length === 0) return k$.createElement(k0, null, k$.createElement(C, {
        dimColor: !0
    }, "No matching MCP tools found"));
    return k$.createElement(k0, null, k$.createElement(C, null, "Found ", k$.createElement(C, {
        bold: !0
    }, Q.length), " ", Q.length === 1 ? "tool" : "tools"))
}
