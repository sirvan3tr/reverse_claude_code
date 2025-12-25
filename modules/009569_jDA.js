function jDA({
    initial: A,
    sessionModel: Q,
    onSelect: B,
    onCancel: G,
    isStandaloneCommand: Z
}) {
    let Y = A === null ? Jw0 : A,
        J = 10,
        X = xQ(),
        I = gK1.useMemo(() => OrA(), []),
        W = gK1.useMemo(() => I.map((D) => ({
            ...D,
            value: D.value === null ? Jw0 : D.value
        })), [I]),
        K = gK1.useMemo(() => W.some((D) => D.value === Y) ? Y : W[0]?.value ?? void 0, [W, Y]),
        V = Math.min(10, W.length),
        H = Math.max(0, W.length - V);
    return a8.createElement(T, {
        flexDirection: "column",
        width: "100%"
    }, Z && a8.createElement($8, {
        dividerColor: "permission",
        dividerDimColor: !1
    }), a8.createElement(T, {
        flexDirection: "column",
        paddingX: Z ? 1 : 0
    }, a8.createElement(T, {
        flexDirection: "column"
    }, a8.createElement(T, {
        marginBottom: 1,
        flexDirection: "column"
    }, a8.createElement(C, {
        color: "remember",
        bold: !0
    }, "Select model"), a8.createElement(C, {
        dimColor: !0
    }, "Switch between Claude models. Applies to this session and future Claude Code sessions. For other/previous model names, specify with --model."), Q && a8.createElement(C, {
        dimColor: !0
    }, "Currently using ", ly(Q), " for this session (set by plan mode). Selecting a model will undo this.")), a8.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, a8.createElement(T, {
        flexDirection: "column"
    }, a8.createElement(x0, {
        defaultValue: Y,
        defaultFocusValue: K,
        options: W,
        onChange: (D) => B(D === Jw0 ? null : D),
        onCancel: G ?? (() => {}),
        visibleOptionCount: V
    })), H > 0 && a8.createElement(T, {
        paddingLeft: 3
    }, a8.createElement(C, {
        dimColor: !0
    }, "and ", H, " more…")))), Z && a8.createElement(C, {
        dimColor: !0,
        italic: !0
    }, X.pending ? a8.createElement(a8.Fragment, null, "Press ", X.keyName, " again to exit") : a8.createElement(uB, null, a8.createElement(M0, {
        shortcut: "Enter",
        action: "confirm"
    }), a8.createElement(M0, {
        shortcut: "Esc",
        action: "exit"
    })))))
}
