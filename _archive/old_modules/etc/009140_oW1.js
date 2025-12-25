function oW1(A) {
    let {
        dimColor: Q,
        fixedWidth: B,
        gap: G,
        paddingX: Z
    } = A;
    return n2.createElement(T, {
        paddingX: Z,
        flexDirection: "row",
        gap: G
    }, n2.createElement(T, {
        flexDirection: "column",
        width: B ? 22 : void 0
    }, n2.createElement(T, null, n2.createElement(C, {
        dimColor: Q
    }, "! for bash mode")), n2.createElement(T, null, n2.createElement(C, {
        dimColor: Q
    }, "/ for commands")), n2.createElement(T, null, n2.createElement(C, {
        dimColor: Q
    }, "@ for file paths")), n2.createElement(T, null, n2.createElement(C, {
        dimColor: Q
    }, "& for background")), !1), n2.createElement(T, {
        flexDirection: "column",
        width: B ? 35 : void 0
    }, n2.createElement(T, null, n2.createElement(C, {
        dimColor: Q
    }, "double tap esc to clear input")), n2.createElement(T, null, n2.createElement(C, {
        dimColor: Q
    }, jC.displayText.replace("+", " + "), " to auto-accept edits")), n2.createElement(T, null, n2.createElement(C, {
        dimColor: Q
    }, "ctrl + o for verbose output")), n2.createElement(T, null, n2.createElement(C, {
        dimColor: Q
    }, "ctrl + t to show todos")), n2.createElement(T, null, n2.createElement(C, {
        dimColor: Q
    }, Ol2()))), n2.createElement(T, {
        flexDirection: "column"
    }, n2.createElement(T, null, n2.createElement(C, {
        dimColor: Q
    }, "ctrl + _ to undo")), Ip0 && n2.createElement(T, null, n2.createElement(C, {
        dimColor: Q
    }, "ctrl + z to suspend")), n2.createElement(T, null, n2.createElement(C, {
        dimColor: Q
    }, W0A.displayText.replace("+", " + "), " to paste images")), n2.createElement(T, null, n2.createElement(C, {
        dimColor: Q
    }, KA1.displayText.replace("+", " + "), " to switch model")), n2.createElement(T, null, n2.createElement(C, {
        dimColor: Q
    }, "ctrl + s to stash prompt"))))
}
