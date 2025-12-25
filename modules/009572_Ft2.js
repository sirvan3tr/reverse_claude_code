function Ft2({
    currentValue: A,
    onSelect: Q,
    onCancel: B,
    isMidConversation: G
}) {
    let Z = xQ(),
        Y = [{
            value: "true",
            label: "Enabled",
            description: "Claude will think before responding"
        }, {
            value: "false",
            label: "Disabled",
            description: "Claude will respond without extended thinking"
        }];
    return x1((J, X) => {
        if (X.escape && B) B()
    }), X7.createElement(T, {
        flexDirection: "column",
        width: "100%"
    }, X7.createElement($8, {
        dividerColor: "permission",
        dividerDimColor: !1
    }), X7.createElement(T, {
        flexDirection: "column",
        paddingX: 1
    }, X7.createElement(T, {
        flexDirection: "column"
    }, X7.createElement(T, {
        marginBottom: 1,
        flexDirection: "column"
    }, X7.createElement(C, {
        color: "remember",
        bold: !0
    }, "Toggle thinking mode"), X7.createElement(C, {
        dimColor: !0
    }, "Enable or disable thinking for this session."), G && X7.createElement(C, {
        color: "warning"
    }, "Changing mid-conversation may reduce quality. For best results, set this at the start of a session.")), X7.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, X7.createElement(x0, {
        defaultValue: A ? "true" : "false",
        defaultFocusValue: A ? "true" : "false",
        options: Y,
        onChange: (J) => Q(J === "true"),
        onCancel: B ?? (() => {}),
        visibleOptionCount: 2
    }))), X7.createElement(C, {
        dimColor: !0,
        italic: !0
    }, Z.pending ? X7.createElement(X7.Fragment, null, "Press ", Z.keyName, " again to exit") : X7.createElement(uB, null, X7.createElement(M0, {
        shortcut: "Enter",
        action: "confirm"
    }), X7.createElement(M0, {
        shortcut: "Esc",
        action: "exit"
    })))))
}
