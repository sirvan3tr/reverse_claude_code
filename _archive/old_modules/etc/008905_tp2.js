function tp2({
    apiKeyStatus: A,
    autoUpdaterResult: Q,
    debug: B,
    isAutoUpdating: G,
    verbose: Z,
    messages: Y,
    onAutoUpdaterResult: J,
    onChangeIsUpdating: X,
    ideSelection: I,
    mcpClients: W,
    isInputWrapped: K = !1
}) {
    let V = TW1.useMemo(() => {
            let S = QS(Y);
            return gK(S)
        }, [Y]),
        H = up2(V),
        D = KDA(W),
        [{
            notifications: F
        }] = LQ(),
        {
            addNotification: E,
            removeNotification: z
        } = l8(),
        $ = hKA(),
        N = !(D === "connected" && (I?.filePath || I?.text && I.lineCount > 0)) || G || Q?.status !== "success",
        M = $.isUsingOverage,
        R = O6(),
        j = R === "team" || R === "enterprise",
        P = Md(),
        b = K && !H && A !== "invalid" && A !== "missing" && P !== void 0;
    return TW1.useEffect(() => {
        if (b && P) n("tengu_external_editor_hint_shown", {}), E({
            key: "external-editor-hint",
            jsx: X8.createElement(C, {
                dimColor: !0
            }, X8.createElement(M0, {
                shortcut: "ctrl+g",
                action: `edit in ${oH(P)}`
            })),
            priority: "immediate",
            timeoutMs: 5000
        });
        else z("external-editor-hint")
    }, [b, P, E, z]), X8.createElement(W4A, null, X8.createElement(T, {
        flexDirection: "column",
        alignItems: "flex-end"
    }, X8.createElement(pp2, {
        ideSelection: I,
        mcpClients: W
    }), F.current && ("jsx" in F.current ? X8.createElement(T, {
        key: F.current.key
    }, F.current.jsx) : X8.createElement(C, {
        color: F.current.color,
        dimColor: !F.current.color
    }, F.current.text)), M && !j && X8.createElement(T, null, X8.createElement(C, {
        dimColor: !0
    }, "Now using extra usage")), A === "invalid" && X8.createElement(T, null, X8.createElement(C, {
        color: "error"
    }, "Invalid API key · Run /login")), A === "missing" && X8.createElement(T, null, X8.createElement(C, {
        color: "error"
    }, "Missing API key · Run /login")), B && X8.createElement(T, null, X8.createElement(C, {
        color: "warning"
    }, "Debug mode")), A !== "invalid" && A !== "missing" && Z && X8.createElement(T, null, X8.createElement(C, {
        dimColor: !0
    }, V, " tokens")), X8.createElement(hp2, {
        tokenUsage: V
    }), N && X8.createElement(vp2, {
        verbose: Z,
        onAutoUpdaterResult: J,
        autoUpdaterResult: Q,
        isUpdating: G,
        onChangeIsUpdating: X,
        showSuccessMessage: !H
    }), X8.createElement(ap2, null), X8.createElement(rp2, null)))
}
