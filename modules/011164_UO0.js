function UO0({
    instructions: A = Q6A.default.createElement(uB, null, Q6A.default.createElement(M0, {
        shortcut: "↑↓",
        action: "navigate"
    }), Q6A.default.createElement(M0, {
        shortcut: "Enter",
        action: "select"
    }), Q6A.default.createElement(M0, {
        shortcut: "Esc",
        action: "go back"
    }))
}) {
    let Q = xQ();
    return Q6A.default.createElement(T, {
        marginLeft: 3
    }, Q6A.default.createElement(C, {
        dimColor: !0
    }, Q.pending ? `Press ${Q.keyName} again to exit` : A))
}
