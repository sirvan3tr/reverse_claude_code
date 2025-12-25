function bl2({
    exitMessage: A,
    vimMode: Q,
    mode: B,
    toolPermissionContext: G,
    suppressHint: Z,
    tasksSelected: Y,
    teamsSelected: J,
    diffSelected: X,
    isPasting: I,
    isSearching: W,
    historyQuery: K,
    setHistoryQuery: V,
    historyFailedMatch: H
}) {
    if (A.show) return z3.createElement(C, {
        dimColor: !0,
        key: "exit-message"
    }, "Press ", A.key, " again to exit");
    if (I) return z3.createElement(C, {
        dimColor: !0,
        key: "pasting-message"
    }, "Pasting text…");
    let D = $DA() && Q === "INSERT" && !W;
    return z3.createElement(T, {
        justifyContent: "flex-start",
        gap: 1
    }, W && z3.createElement(Tl2, {
        value: K,
        onChange: V,
        historyFailedMatch: H
    }), D ? z3.createElement(C, {
        dimColor: !0,
        key: "vim-insert"
    }, "-- INSERT --") : null, z3.createElement(ds5, {
        mode: B,
        toolPermissionContext: G,
        showHint: !Z && !D,
        tasksSelected: Y,
        teamsSelected: J,
        diffSelected: X
    }))
}

