function hK1({
    onDone: A,
    toolUseContext: Q
}) {
    let [{
        tasks: B
    }, G] = LQ(), [Z, Y] = j4A.useState({
        mode: "list"
    }), [J, X] = j4A.useState(0), I = B, W = Object.values(I ?? {}).map(x17), K = W.sort((S, u) => {
        if (S.status === "running" && u.status !== "running") return -1;
        if (S.status !== "running" && u.status === "running") return 1;
        return u.task.startTime - S.task.startTime
    }), V = K.filter((S) => S.type === "local_bash"), H = K.filter((S) => S.type === "remote_agent"), D = K.filter((S) => S.type === "local_agent"), F = j4A.useMemo(() => {
        return [...V, ...H, ...D]
    }, [V, H, D]), E = F[J] || null;
    x1((S, u) => {
        if (Z.mode !== "list") return;
        if (u.escape) {
            A("Background tasks dialog dismissed", {
                display: "system"
            });
            return
        }
        if (u.upArrow) {
            X((g) => Math.max(0, g - 1));
            return
        }
        if (u.downArrow) {
            X((g) => Math.min(F.length - 1, g + 1));
            return
        }
        if (!E) return;
        if (u.return) {
            Y({
                mode: "detail",
                itemId: E.id
            });
            return
        }
        if (S === "k") {
            if (E.type === "local_bash" && E.status === "running") $(E.id);
            else if (E.type === "local_agent" && E.status === "running") L(E.id)
        }
    });
    let z = xQ();
    async function $(S) {
        await So.kill(S, {
            abortController: Q.abortController,
            getAppState: Q.getAppState,
            setAppState: G
        })
    }
    async function L(S) {
        await XG1.kill(S, {
            abortController: Q.abortController,
            getAppState: Q.getAppState,
            setAppState: G
        })
    }
    j4A.useEffect(() => {
        if (Z.mode !== "list" && !Object.keys(I ?? {}).includes(Z.itemId)) Y({
            mode: "list"
        });
        let S = F.length;
        if (J >= S && S > 0) X(S - 1)
    }, [Z, I, J, F]);
    let N = () => {
        Y({
            mode: "list"
        })
    };
    if (Z.mode !== "list" && I) {
        let S = I[Z.itemId];
        if (!S) return null;
        switch (S.type) {
            case "local_bash":
                return n8.default.createElement(rl2, {
                    shell: S,
                    onDone: A,
                    onKillShell: () => void $(S.id),
                    onBack: N,
                    key: `shell-${S.id}`
                });
            case "local_agent":
                return n8.default.createElement(wr2, {
                    agent: S,
                    onDone: A,
                    onKillAgent: () => void L(S.id),
                    onBack: N,
                    key: `agent-${S.id}`
                });
            case "remote_agent":
                return n8.default.createElement($r2, {
                    session: S,
                    onDone: A,
                    toolUseContext: Q,
                    onBack: N,
                    key: `session-${S.id}`
                })
        }
    }
    let M = V.filter((S) => S.status === "running").length,
        R = H.filter((S) => S.status === "running" || S.status === "pending").length,
        j = D.filter((S) => S.status === "running").length,
        P = YL([...M > 0 ? [n8.default.createElement(C, {
            key: "shells"
        }, M, " ", M !== 1 ? "active shells" : "active shell")] : [], ...R > 0 ? [n8.default.createElement(C, {
            key: "sessions"
        }, R, " ", R !== 1 ? "active sessions" : "active session")] : [], ...j > 0 ? [n8.default.createElement(C, {
            key: "agents"
        }, j, " ", j !== 1 ? "active agents" : "active agent")] : []], (S) => n8.default.createElement(C, {
            key: `separator-${S}`
        }, " · ")),
        b = [n8.default.createElement(M0, {
            key: "upDown",
            shortcut: "↑/↓",
            action: "select"
        }), n8.default.createElement(M0, {
            key: "enter",
            shortcut: "Enter",
            action: "view"
        }), ...[], ...(E?.type === "local_bash" || E?.type === "local_agent") && E.status === "running" ? [n8.default.createElement(M0, {
            key: "kill",
            shortcut: "k",
            action: "kill"
        })] : [], n8.default.createElement(M0, {
            key: "esc",
            shortcut: "Esc",
            action: "close"
        })];
    return n8.default.createElement(T, {
        width: "100%",
        flexDirection: "column"
    }, n8.default.createElement(T, {
        borderStyle: "round",
        borderColor: "background",
        flexDirection: "column",
        marginTop: 1,
        paddingLeft: 1,
        paddingRight: 1,
        width: "100%"
    }, n8.default.createElement(C, {
        color: "background",
        bold: !0
    }, "Background tasks"), n8.default.createElement(C, {
        dimColor: !0
    }, P), W.length === 0 ? n8.default.createElement(C, {
        dimColor: !0
    }, "No tasks currently running") : n8.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, V.length > 0 && n8.default.createElement(T, {
        flexDirection: "column"
    }, (H.length > 0 || D.length > 0) && n8.default.createElement(C, {
        dimColor: !0
    }, n8.default.createElement(C, {
        bold: !0
    }, "  ", "Bashes"), " (", V.length, ")"), n8.default.createElement(T, {
        flexDirection: "column"
    }, V.map((S, u) => n8.default.createElement(Qw0, {
        key: S.id,
        item: S,
        isSelected: u === J
    })))), H.length > 0 && n8.default.createElement(T, {
        flexDirection: "column",
        marginTop: V.length > 0 ? 1 : 0
    }, n8.default.createElement(C, {
        dimColor: !0
    }, n8.default.createElement(C, {
        bold: !0
    }, "  ", "Remote sessions"), " (", H.length, ")"), n8.default.createElement(T, {
        flexDirection: "column"
    }, H.map((S, u) => n8.default.createElement(Qw0, {
        key: S.id,
        item: S,
        isSelected: V.length + u === J
    })))), D.length > 0 && n8.default.createElement(T, {
        flexDirection: "column",
        marginTop: V.length > 0 || H.length > 0 ? 1 : 0
    }, n8.default.createElement(C, {
        dimColor: !0
    }, n8.default.createElement(C, {
        bold: !0
    }, "  ", "Async agents"), " (", D.length, ")"), n8.default.createElement(T, {
        flexDirection: "column"
    }, D.map((S, u) => n8.default.createElement(Qw0, {
        key: S.id,
        item: S,
        isSelected: V.length + H.length + u === J
    })))))), n8.default.createElement(T, {
        marginLeft: 2
    }, z.pending ? n8.default.createElement(C, {
        dimColor: !0
    }, "Press ", z.keyName, " again to exit") : n8.default.createElement(C, {
        dimColor: !0
    }, n8.default.createElement(uB, null, b))))
}

