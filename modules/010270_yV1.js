function yV1({
    onBackground: A
}) {
    x1((B, G) => {
        if (B === "b" && G.ctrl) A()
    });
    let Q = DQ.terminal === "tmux" ? "ctrl+b ctrl+b" : "ctrl+b";
    return BZ.createElement(T, {
        paddingLeft: 5
    }, BZ.createElement(C, {
        dimColor: !0
    }, BZ.createElement(M0, {
        shortcut: Q,
        action: "run in background"
    })))
}

