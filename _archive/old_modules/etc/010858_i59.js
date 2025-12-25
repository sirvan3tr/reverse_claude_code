function i59({
    error: A,
    errorReason: Q,
    errorInstructions: B
}) {
    return cV.default.createElement(cV.default.Fragment, null, cV.default.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderDimColor: !0,
        paddingX: 1
    }, cV.default.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, cV.default.createElement(C, {
        bold: !0
    }, "Install GitHub App")), cV.default.createElement(C, {
        color: "error"
    }, "Error: ", A), Q && cV.default.createElement(T, {
        marginTop: 1
    }, cV.default.createElement(C, {
        dimColor: !0
    }, "Reason: ", Q)), B && B.length > 0 && cV.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, cV.default.createElement(C, {
        dimColor: !0
    }, "How to fix:"), B.map((G, Z) => cV.default.createElement(T, {
        key: Z,
        marginLeft: 2
    }, cV.default.createElement(C, {
        dimColor: !0
    }, "• "), cV.default.createElement(C, null, G)))), cV.default.createElement(T, {
        marginTop: 1
    }, cV.default.createElement(C, {
        dimColor: !0
    }, "For manual setup instructions, see:", " ", cV.default.createElement(C, {
        color: "claude"
    }, nb)))), cV.default.createElement(T, {
        marginLeft: 3
    }, cV.default.createElement(C, {
        dimColor: !0
    }, "Press any key to exit")))
}
