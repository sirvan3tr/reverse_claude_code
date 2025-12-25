function w99({
    onRun: A,
    onCancel: Q,
    reason: B
}) {
    let G = uDA.useRef(!1);
    return x1(uDA.useCallback((Z, Y) => {
        if (Y.escape) Q()
    }, [Q])), uDA.useEffect(() => {
        if (!G.current) G.current = !0, A()
    }, [A]), eF.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, eF.createElement(T, null, eF.createElement(C, {
        bold: !0
    }, "Running /issue to capture feedback...")), eF.createElement(T, null, eF.createElement(C, {
        dimColor: !0
    }, "Press ", eF.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    }), " anytime")), eF.createElement(T, null, eF.createElement(C, {
        dimColor: !0
    }, "Reason: ", B)))
}

