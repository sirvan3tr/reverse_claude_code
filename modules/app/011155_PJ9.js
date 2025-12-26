function PJ9({
    source: A,
    agents: Q,
    onBack: B,
    onSelect: G,
    onCreateNew: Z,
    changes: Y
}) {
    let [J, X] = ZB.useState(null), [I, W] = ZB.useState(!0), K = (L) => {
        return {
            isOverridden: !!L.overriddenBy,
            overriddenBy: L.overriddenBy || null
        }
    }, V = () => {
        return ZB.createElement(T, null, ZB.createElement(C, {
            color: I ? "suggestion" : void 0
        }, I ? `${G1.pointer} ` : "  "), ZB.createElement(C, {
            color: I ? "suggestion" : void 0
        }, "Create new agent"))
    }, H = (L) => {
        let N = L.source === "built-in",
            M = !N && !I && J?.agentType === L.agentType && J?.source === L.source,
            {
                isOverridden: R,
                overriddenBy: j
            } = K(L),
            P = N || R,
            b = !N && M ? "suggestion" : void 0,
            S = L.model || Tg1;
        return ZB.createElement(T, {
            key: `${L.agentType}-${L.source}`
        }, ZB.createElement(C, {
            dimColor: P && !M,
            color: b
        }, N ? "" : M ? `${G1.pointer} ` : "  "), ZB.createElement(C, {
            dimColor: P && !M,
            color: b
        }, L.agentType), S && ZB.createElement(C, {
            dimColor: !0,
            color: b
        }, " · ", S === "inherit" ? "inherit" : S), j && ZB.createElement(C, {
            dimColor: !M,
            color: M ? "warning" : void 0
        }, " ", G1.warning, " overridden by ", j))
    }, D = ZB.useMemo(() => {
        let L = Q.filter((N) => N.source !== "built-in");
        if (A === "all") return [...L.filter((N) => N.source === "userSettings"), ...L.filter((N) => N.source === "projectSettings"), ...L.filter((N) => N.source === "policySettings")];
        return L
    }, [Q, A]);
    ZB.useEffect(() => {
        if (!J && !I && D.length > 0)
            if (Z) W(!0);
            else X(D[0] || null)
    }, [D, J, I, Z]), x1((L, N) => {
        if (N.escape) {
            B();
            return
        }
        if (N.return) {
            if (I && Z) Z();
            else if (J) G(J);
            return
        }
        if (!N.upArrow && !N.downArrow) return;
        let M = !!Z,
            R = D.length + (M ? 1 : 0);
        if (R === 0) return;
        let j = 0;
        if (!I && J) {
            let b = D.findIndex((S) => S.agentType === J.agentType && S.source === J.source);
            if (b >= 0) j = M ? b + 1 : b
        }
        let P = N.upArrow ? j === 0 ? R - 1 : j - 1 : j === R - 1 ? 0 : j + 1;
        if (M && P === 0) W(!0), X(null);
        else {
            let b = M ? P - 1 : P,
                S = D[b];
            if (S) W(!1), X(S)
        }
    });
    let F = (L = "Built-in (always available):") => {
            let N = Q.filter((M) => M.source === "built-in");
            return ZB.createElement(T, {
                flexDirection: "column",
                marginBottom: 1,
                paddingLeft: 2
            }, ZB.createElement(C, {
                bold: !0,
                dimColor: !0
            }, L), N.map(H))
        },
        E = (L, N) => {
            if (!N.length) return null;
            let M = N[0]?.baseDir;
            return ZB.createElement(T, {
                flexDirection: "column",
                marginBottom: 1
            }, ZB.createElement(T, {
                paddingLeft: 2
            }, ZB.createElement(C, {
                bold: !0,
                dimColor: !0
            }, L), M && ZB.createElement(C, {
                dimColor: !0
            }, " (", M, ")")), N.map((R) => H(R)))
        },
        z = DFA(A);
    if (!Q.length || A !== "built-in" && !Q.some((L) => L.source !== "built-in")) return ZB.createElement(js, {
        title: z,
        subtitle: "No agents found"
    }, Z && ZB.createElement(T, {
        marginY: 1
    }, V()), ZB.createElement(C, {
        dimColor: !0
    }, "No agents found. Create specialized subagents that Claude can delegate to."), ZB.createElement(C, {
        dimColor: !0
    }, "Each subagent has its own context window, custom system prompt, and specific tools."), ZB.createElement(C, {
        dimColor: !0
    }, "Try creating: Code Reviewer, Code Simplifier, Security Reviewer, Tech Lead, or UX Reviewer."), A !== "built-in" && Q.some((L) => L.source === "built-in") && ZB.createElement(ZB.Fragment, null, ZB.createElement(T, {
        marginTop: 1
    }, ZB.createElement($8, null)), F()));
    return ZB.createElement(js, {
        title: z,
        subtitle: `${Q.filter((L)=>!L.overriddenBy).length} agents`
    }, Y && Y.length > 0 && ZB.createElement(T, {
        marginTop: 1
    }, ZB.createElement(C, {
        dimColor: !0
    }, Y[Y.length - 1])), ZB.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, Z && ZB.createElement(T, {
        marginBottom: 1
    }, V()), A === "all" ? ZB.createElement(ZB.Fragment, null, E("User agents", Q.filter((L) => L.source === "userSettings")), E("Project agents", Q.filter((L) => L.source === "projectSettings")), E("Managed agents", Q.filter((L) => L.source === "policySettings")), E("Plugin agents", Q.filter((L) => L.source === "plugin")), E("CLI arg agents", Q.filter((L) => L.source === "flagSettings")), (() => {
        let L = Q.filter((N) => N.source === "built-in");
        return L.length > 0 ? ZB.createElement(T, {
            flexDirection: "column",
            marginBottom: 1,
            paddingLeft: 2
        }, ZB.createElement(C, {
            dimColor: !0
        }, ZB.createElement(C, {
            bold: !0
        }, "Built-in agents"), " (always available)"), L.map(H)) : null
    })()) : A === "built-in" ? ZB.createElement(ZB.Fragment, null, ZB.createElement(C, {
        dimColor: !0,
        italic: !0
    }, "Built-in agents are provided by default and cannot be modified."), ZB.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, Q.map((L) => H(L)))) : ZB.createElement(ZB.Fragment, null, Q.filter((L) => L.source !== "built-in").map((L) => H(L)), Q.some((L) => L.source === "built-in") && ZB.createElement(ZB.Fragment, null, ZB.createElement(T, {
        marginTop: 1
    }, ZB.createElement($8, null)), F()))))
}
