function ls5({
    apiKeyStatus: A,
    debug: Q,
    exitMessage: B,
    vimMode: G,
    mode: Z,
    autoUpdaterResult: Y,
    isAutoUpdating: J,
    verbose: X,
    onAutoUpdaterResult: I,
    onChangeIsUpdating: W,
    suggestions: K,
    selectedSuggestion: V,
    toolPermissionContext: H,
    helpOpen: D,
    suppressHint: F,
    tasksSelected: E,
    teamsSelected: z,
    diffSelected: $,
    ideSelection: L,
    mcpClients: N,
    isPasting: M = !1,
    isInputWrapped: R = !1,
    messages: j,
    isSearching: P,
    historyQuery: b,
    setHistoryQuery: S,
    historyFailedMatch: u
}) {
    let g = U$(),
        s = F || g$0(g) || P;
    if (K.length) return oF.createElement(T, {
        paddingX: 2,
        paddingY: 0
    }, oF.createElement(d$0, {
        suggestions: K,
        selectedSuggestion: V
    }));
    if (D) return oF.createElement(oW1, {
        dimColor: !0,
        fixedWidth: !0,
        paddingX: 2
    });
    return oF.createElement(T, {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingX: 2
    }, oF.createElement(T, {
        flexDirection: "column"
    }, Z === "prompt" && !B.show && !M && g$0(g) && oF.createElement(hl2, {
        messages: j
    }), oF.createElement(bl2, {
        exitMessage: B,
        vimMode: G,
        mode: Z,
        toolPermissionContext: H,
        suppressHint: s,
        tasksSelected: E,
        teamsSelected: z,
        diffSelected: $,
        isPasting: M,
        isSearching: P,
        historyQuery: b,
        setHistoryQuery: S,
        historyFailedMatch: u
    })), oF.createElement(tp2, {
        apiKeyStatus: A,
        autoUpdaterResult: Y,
        debug: Q,
        isAutoUpdating: J,
        verbose: X,
        messages: j,
        onAutoUpdaterResult: I,
        onChangeIsUpdating: W,
        ideSelection: L,
        mcpClients: N,
        isInputWrapped: R
    }))
}
