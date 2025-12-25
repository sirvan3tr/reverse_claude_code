function nDA({
    query: A,
    placeholder: Q = "Search…",
    isFocused: B,
    isTerminalFocused: G,
    prefix: Z = "⌕",
    width: Y
}) {
    return h$.default.createElement(T, {
        flexShrink: 0,
        borderStyle: "round",
        borderColor: B ? "suggestion" : void 0,
        borderDimColor: !B,
        paddingX: 1,
        width: Y
    }, h$.default.createElement(C, {
        dimColor: !B
    }, Z, " ", B ? h$.default.createElement(h$.default.Fragment, null, A ? h$.default.createElement(h$.default.Fragment, null, h$.default.createElement(C, {
        bold: !0
    }, A), G && h$.default.createElement(C, {
        color: "suggestion"
    }, "█")) : h$.default.createElement(h$.default.Fragment, null, G && h$.default.createElement(C, {
        color: "suggestion"
    }, "█"), h$.default.createElement(C, {
        dimColor: !0
    }, Q))) : A ? h$.default.createElement(C, null, A) : h$.default.createElement(C, null, Q)))
}
