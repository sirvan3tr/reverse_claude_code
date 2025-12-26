function XX9({
    agent: A,
    tools: Q,
    onSaved: B,
    onBack: G
}) {
    let [, Z] = LQ(), [Y, J] = __.useState("menu"), [X, I] = __.useState(0), [W, K] = __.useState(null), [V, H] = __.useState(A.color), D = __.useCallback(async () => {
        try {
            let N = dH1(A);
            await or(N), B(`Opened ${A.agentType} in editor. If you made edits, restart to load the latest version.`)
        } catch (N) {
            K(N instanceof Error ? N.message : "Failed to open editor")
        }
    }, [A, B]), F = __.useCallback(async (N = {}) => {
        let {
            tools: M,
            color: R,
            model: j
        } = N, P = R ?? V, b = M !== void 0, S = j !== void 0, u = P !== A.color;
        if (!b && !S && !u) return !1;
        try {
            if (!yy2(A) && !IX1(A)) return !1;
            if (await jJ9(A, A.whenToUse, M ?? A.tools, A.getSystemPrompt(), P, j ?? A.model), u && P) kKA(A.agentType, P);
            return Z((g) => {
                let s = g.agentDefinitions.allAgents.map((c) => c.agentType === A.agentType ? {
                    ...c,
                    tools: M ?? c.tools,
                    color: P,
                    model: j ?? c.model
                } : c);
                return {
                    ...g,
                    agentDefinitions: {
                        ...g.agentDefinitions,
                        activeAgents: Fb(s),
                        allAgents: s
                    }
                }
            }), B(`Updated agent: ${V1.bold(A.agentType)}`), !0
        } catch (g) {
            return K(g instanceof Error ? g.message : "Failed to save agent"), !1
        }
    }, [A, V, B, Z]), E = __.useMemo(() => [{
        label: "Open in editor",
        action: D
    }, {
        label: "Edit tools",
        action: () => J("edit-tools")
    }, {
        label: "Edit model",
        action: () => J("edit-model")
    }, {
        label: "Edit color",
        action: () => J("edit-color")
    }], [D]), z = __.useCallback(() => {
        if (K(null), Y === "menu") G();
        else J("menu")
    }, [Y, G]), $ = __.useCallback((N) => {
        if (N.upArrow) I((M) => Math.max(0, M - 1));
        else if (N.downArrow) I((M) => Math.min(E.length - 1, M + 1));
        else if (N.return) {
            let M = E[X];
            if (M) M.action()
        }
    }, [E, X]);
    x1((N, M) => {
        if (M.escape) {
            z();
            return
        }
        if (Y === "menu") $(M)
    });
    let L = () => aV.createElement(T, {
        flexDirection: "column"
    }, aV.createElement(C, {
        dimColor: !0
    }, "Source: ", DFA(A.source)), aV.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, E.map((N, M) => aV.createElement(C, {
        key: N.label,
        color: M === X ? "suggestion" : void 0
    }, M === X ? `${G1.pointer} ` : "  ", N.label))), W && aV.createElement(T, {
        marginTop: 1
    }, aV.createElement(C, {
        color: "error"
    }, W)));
    switch (Y) {
        case "menu":
            return L();
        case "edit-tools":
            return aV.createElement(cH1, {
                tools: Q,
                initialTools: A.tools,
                onComplete: async (N) => {
                    J("menu"), await F({
                        tools: N
                    })
                }
            });
        case "edit-color":
            return aV.createElement(iH1, {
                agentName: A.agentType,
                currentColor: V || A.color || "automatic",
                onConfirm: async (N) => {
                    H(N), J("menu"), await F({
                        color: N
                    })
                }
            });
        case "edit-model":
            return aV.createElement(lH1, {
                initialModel: A.model,
                onComplete: async (N) => {
                    J("menu"), await F({
                        model: N
                    })
                }
            });
        default:
            return null
    }
}
