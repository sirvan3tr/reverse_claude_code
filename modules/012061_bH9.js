function bH9({
    commands: A,
    worktreePaths: Q,
    initialTools: B,
    mcpClients: G,
    dynamicMcpConfig: Z,
    mcpCliEndpoint: Y,
    appState: J,
    onChangeAppState: X,
    debug: I,
    strictMcpConfig: W = !1,
    systemPrompt: K,
    appendSystemPrompt: V,
    initialSearchQuery: H,
    disableSlashCommands: D = !1
}) {
    let {
        rows: F
    } = KB(), [E, z] = XG.default.useState([]), [$, L] = XG.default.useState(!0), [N, M] = XG.default.useState(!1), [R, j] = XG.default.useState(!1), [P, b] = XG.default.useState(null), [S, u] = XG.default.useState(null), g = E.filter((QA) => !QA.isSidechain);
    xQ();
    let s = Ym();
    XG.default.useEffect(() => {
        ya(Q).then((QA) => {
            z(QA), L(!1)
        }).catch((QA) => {
            t(QA), L(!1)
        })
    }, [Q]);
    let c = XG.default.useCallback((QA) => {
            L(!0), (QA ? TTA() : ya(Q)).then((wA) => {
                z(wA)
            }).catch((wA) => {
                t(wA)
            }).finally(() => {
                L(!1)
            })
        }, [Q]),
        v = XG.default.useCallback(() => {
            let QA = !R;
            j(QA), c(QA)
        }, [R, c]);

    function d() {
        process.exit(1)
    }
    async function e(QA) {
        M(!0);
        let TA = vH1(QA, R, Q);
        if (TA.isCrossProject) {
            if (!TA.isSameRepoWorktree) {
                await _s(TA.command), u(TA.command);
                return
            }
        }
        try {
            let wA = await vo(QA, void 0);
            if (!wA) throw Error("Failed to load conversation");
            if (wA.sessionId) {
                if (gq(tN(wA.sessionId)), is()) F6A();
                await MR(), FqA(wA.sessionId)
            }
            if (!oE()) await $I();
            z([]), b(wA)
        } catch (wA) {
            throw t(wA), wA
        }
    }
    if (S) return XG.default.createElement(LW7, {
        command: S
    });
    if (P) return XG.default.createElement(C5, {
        initialState: J,
        onChangeAppState: X
    }, XG.default.createElement(mDA, {
        initialPrompt: "",
        debug: I,
        commands: A,
        initialTools: B,
        initialMessages: P.messages,
        initialFileHistorySnapshots: P.fileHistorySnapshots,
        mcpClients: G,
        dynamicMcpConfig: Z,
        mcpCliEndpoint: Y,
        strictMcpConfig: W,
        systemPrompt: K,
        appendSystemPrompt: V,
        disableSlashCommands: D
    }));
    if ($) return XG.default.createElement(T, null, XG.default.createElement(b9, null), XG.default.createElement(C, null, " Loading conversations…"));
    if (N) return XG.default.createElement(T, null, XG.default.createElement(b9, null), XG.default.createElement(C, null, " Resuming conversation…"));
    if (g.length === 0) return XG.default.createElement(T, {
        flexDirection: "column"
    }, XG.default.createElement(C, null, "No conversations found to resume."), XG.default.createElement(C, {
        dimColor: !0
    }, "Press Ctrl+C to exit and start a new conversation."));
    return XG.default.createElement(C5, {
        initialState: J,
        onChangeAppState: X
    }, XG.default.createElement(ubA, {
        logs: g,
        maxHeight: F,
        onCancel: d,
        onSelect: e,
        onLogsChanged: s ? () => c(R) : void 0,
        initialSearchQuery: H,
        showAllProjects: R,
        onToggleAllProjects: v,
        onAgenticSearch: dbA
    }))
}

