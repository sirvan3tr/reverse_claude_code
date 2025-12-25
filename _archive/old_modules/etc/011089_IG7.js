function IG7({
    planContent: A,
    planPath: Q,
    editorName: B
}) {
    return hX.createElement(T, {
        flexDirection: "column"
    }, hX.createElement(C, {
        bold: !0
    }, "Current Plan"), hX.createElement(C, {
        dimColor: !0
    }, Q), hX.createElement(T, {
        marginTop: 1
    }, hX.createElement(C, null, A)), B && hX.createElement(T, {
        marginTop: 1
    }, hX.createElement(C, {
        dimColor: !0
    }, '"/plan open"'), hX.createElement(C, {
        dimColor: !0
    }, " to edit this plan in "), hX.createElement(C, {
        bold: !0,
        dimColor: !0
    }, B)))
}
