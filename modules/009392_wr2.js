function wr2({
    agent: A,
    onDone: Q,
    onKillAgent: B,
    onBack: G
}) {
    let [Z] = LQ(), Y = Z.todos[A.agentId] ?? [], J = Y.filter((F) => F.status === "completed").length, [X] = A2(), I = $5.useMemo(() => Mz(TN()), []), W = kU0(A.startTime, A.status === "running");
    x1((F, E) => {
        if (E.escape || E.return || F === " ") Q();
        else if (E.leftArrow && G) G();
        else if (F === "k" && A.status === "running" && B) B()
    });
    let K = xQ(),
        V = A.prompt.length > 300 ? A.prompt.substring(0, 297) + "…" : A.prompt,
        H = A.result?.totalTokens ?? A.progress?.tokenCount,
        D = A.result?.totalToolUseCount ?? A.progress?.toolUseCount;
    return $5.default.createElement(T, {
        width: "100%",
        flexDirection: "column"
    }, $5.default.createElement(T, {
        width: "100%"
    }, $5.default.createElement(T, {
        borderStyle: "round",
        borderColor: "background",
        flexDirection: "column",
        marginTop: 1,
        paddingLeft: 1,
        paddingRight: 1,
        width: "100%"
    }, $5.default.createElement(T, null, $5.default.createElement(C, {
        color: "background",
        bold: !0
    }, A.selectedAgent?.agentType ?? "agent", " ›", " ", A.description || "Async agent")), $5.default.createElement(T, null, A.status !== "running" && $5.default.createElement(C, {
        color: rA7(A.status)
    }, oA7(A.status), " ", A.status === "completed" ? "Completed" : A.status === "failed" ? "Failed" : "Killed", " · "), $5.default.createElement(C, {
        dimColor: !0
    }, W, H !== void 0 && H > 0 && $5.default.createElement($5.default.Fragment, null, " · ", L3(H), " tokens"), D !== void 0 && D > 0 && $5.default.createElement($5.default.Fragment, null, " · ", D, " tools"))), $5.default.createElement(T, {
        flexDirection: "column"
    }, A.status === "running" && A.progress?.recentActivities && A.progress.recentActivities.length > 0 && $5.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, $5.default.createElement(C, {
        bold: !0,
        dimColor: !0
    }, "Progress"), A.progress.recentActivities.map((F, E) => $5.default.createElement(C, {
        key: E,
        dimColor: E < A.progress.recentActivities.length - 1,
        wrap: "truncate-end"
    }, E === A.progress.recentActivities.length - 1 ? "› " : "  ", sA7(F, I, X)))), Y.length > 0 && $5.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, $5.default.createElement(C, {
        bold: !0,
        dimColor: !0
    }, "Tasks (", J, "/", Y.length, ")"), $5.default.createElement(Kr, {
        todos: Y
    })), $5.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, $5.default.createElement(C, {
        bold: !0,
        dimColor: !0
    }, "Prompt"), $5.default.createElement(C, {
        wrap: "wrap"
    }, V)), A.status === "failed" && A.error && $5.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, $5.default.createElement(C, {
        bold: !0,
        color: "error"
    }, "Error"), $5.default.createElement(C, {
        color: "error",
        wrap: "wrap"
    }, A.error))))), $5.default.createElement(T, {
        marginLeft: 2
    }, K.pending ? $5.default.createElement(C, {
        dimColor: !0
    }, "Press ", K.keyName, " again to exit") : $5.default.createElement(C, {
        dimColor: !0
    }, $5.default.createElement(uB, null, G && $5.default.createElement(M0, {
        shortcut: "←",
        action: "go back"
    }), $5.default.createElement(M0, {
        shortcut: "Esc/Enter/Space",
        action: "close"
    }), A.status === "running" && B && $5.default.createElement(M0, {
        shortcut: "k",
        action: "kill"
    })))))
}
