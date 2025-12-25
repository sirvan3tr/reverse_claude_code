function yZ9({
    log: A,
    onExit: Q,
    onSelect: B
}) {
    let [G, Z] = iV.default.useState(null), [Y, J] = iV.default.useState(!1);
    iV.default.useEffect(() => {
        if (RR(A)) J(!0), HP(A).then((K) => {
            Z(K), J(!1)
        });
        else Z(A)
    }, [A]);
    let X = G ?? A,
        I = rJ(X) || "",
        W = iV1();
    if (x1((K, V) => {
            if (V.escape || V.ctrl && K === "c") Q();
            else if (V.return) B(G ?? A)
        }, {
            isActive: !0
        }), Y) return iV.default.createElement(T, {
        flexDirection: "column",
        padding: 1
    }, iV.default.createElement(T, null, iV.default.createElement(b9, null), iV.default.createElement(C, null, " Loading session…")), iV.default.createElement(C, {
        dimColor: !0
    }, iV.default.createElement(uB, null, iV.default.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    }))));
    return iV.default.createElement(T, {
        flexDirection: "column"
    }, iV.default.createElement(Ds, {
        messages: X.messages,
        normalizedMessageHistory: [],
        tools: W,
        commands: [],
        verbose: !0,
        toolJSX: null,
        toolUseConfirmQueue: [],
        inProgressToolUseIDs: new Set,
        isMessageSelectorVisible: !1,
        conversationId: I,
        screen: "transcript",
        screenToggleId: 1,
        streamingToolUses: [],
        showAllInTranscript: !0,
        isLoading: !1
    }), iV.default.createElement(T, {
        flexShrink: 0,
        flexDirection: "column",
        borderTopDimColor: !0,
        borderBottom: !1,
        borderLeft: !1,
        borderRight: !1,
        borderStyle: "single",
        paddingLeft: 2
    }, iV.default.createElement(C, null, I1A(X.modified), " ·", " ", X.messageCount, " messages", X.gitBranch ? ` · ${X.gitBranch}` : ""), iV.default.createElement(C, {
        dimColor: !0
    }, iV.default.createElement(uB, null, iV.default.createElement(M0, {
        shortcut: "Enter",
        action: "resume"
    }), iV.default.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    })))))
}
