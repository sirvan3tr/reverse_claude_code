function OZ7({
    tagName: A,
    onConfirm: Q,
    onCancel: B
}) {
    return i6.createElement(i6.Fragment, null, i6.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        paddingLeft: 1,
        paddingRight: 1,
        borderColor: "warning",
        gap: 1
    }, i6.createElement(C, {
        bold: !0,
        color: "warning"
    }, "Remove tag?"), i6.createElement(T, {
        flexDirection: "column",
        marginX: 2
    }, i6.createElement(C, null, "Current tag: ", i6.createElement(C, {
        bold: !0
    }, "#", A))), i6.createElement(C, null, "This will remove the tag from the current session."), i6.createElement(x0, {
        onChange: (G) => G === "yes" ? Q() : B(),
        onCancel: B,
        options: [{
            label: "Yes, remove tag",
            value: "yes"
        }, {
            label: "No, keep tag",
            value: "no"
        }]
    })), i6.createElement(T, {
        marginLeft: 3
    }, i6.createElement(C, {
        dimColor: !0
    }, i6.createElement(uB, null, i6.createElement(M0, {
        shortcut: "Enter",
        action: "confirm"
    }), i6.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    })))))
}

