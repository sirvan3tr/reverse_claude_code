function cH1({
    tools: A,
    initialTools: Q,
    onComplete: B,
    onCancel: G
}) {
    let Z = tK.useMemo(() => aF0({
            tools: A,
            isBuiltIn: !1,
            isAsync: !1
        }), [A]),
        Y = !Q || Q.includes("*") ? Z.map((S) => S.name) : Q,
        [J, X] = tK.useState(Y),
        [I, W] = tK.useState(0),
        [K, V] = tK.useState(!1),
        H = tK.useMemo(() => {
            let S = new Set(Z.map((u) => u.name));
            return J.filter((u) => S.has(u))
        }, [J, Z]),
        D = new Set(H),
        F = H.length === Z.length && Z.length > 0,
        E = (S) => {
            if (!S) return;
            X((u) => u.includes(S) ? u.filter((g) => g !== S) : [...u, S])
        },
        z = (S, u) => {
            X((g) => {
                if (u) {
                    let s = S.filter((c) => !g.includes(c));
                    return [...g, ...s]
                } else return g.filter((s) => !S.includes(s))
            })
        },
        $ = () => {
            let S = Z.map((s) => s.name),
                g = H.length === S.length && S.every((s) => H.includes(s)) ? void 0 : H;
            B(g)
        },
        L = tK.useMemo(() => {
            let S = aJ9(),
                u = {
                    readOnly: [],
                    edit: [],
                    execution: [],
                    mcp: [],
                    other: []
                };
            return Z.forEach((g) => {
                if (J_(g)) u.mcp.push(g);
                else if (S.READ_ONLY.toolNames.has(g.name)) u.readOnly.push(g);
                else if (S.EDIT.toolNames.has(g.name)) u.edit.push(g);
                else if (S.EXECUTION.toolNames.has(g.name)) u.execution.push(g);
                else if (g.name !== n3) u.other.push(g)
            }), u
        }, [Z]),
        N = (S) => {
            let g = S.filter((s) => D.has(s.name)).length < S.length;
            return () => {
                let s = S.map((c) => c.name);
                z(s, g)
            }
        },
        M = [];
    M.push({
        id: "continue",
        label: "Continue",
        action: $,
        isContinue: !0
    }), M.push({
        id: "bucket-all",
        label: `${F?G1.checkboxOn:G1.checkboxOff} All tools`,
        action: () => {
            let S = Z.map((u) => u.name);
            z(S, !F)
        }
    });
    let R = aJ9();
    [{
        id: "bucket-readonly",
        name: R.READ_ONLY.name,
        tools: L.readOnly
    }, {
        id: "bucket-edit",
        name: R.EDIT.name,
        tools: L.edit
    }, {
        id: "bucket-execution",
        name: R.EXECUTION.name,
        tools: L.execution
    }, {
        id: "bucket-mcp",
        name: R.MCP.name,
        tools: L.mcp
    }, {
        id: "bucket-other",
        name: R.OTHER.name,
        tools: L.other
    }].forEach(({
        id: S,
        name: u,
        tools: g
    }) => {
        if (g.length === 0) return;
        let c = g.filter((v) => D.has(v.name)).length === g.length;
        M.push({
            id: S,
            label: `${c?G1.checkboxOn:G1.checkboxOff} ${u}`,
            action: N(g)
        })
    });
    let P = M.length;
    M.push({
        id: "toggle-individual",
        label: K ? "Hide advanced options" : "Show advanced options",
        action: () => {
            if (V(!K), K && I > P) W(P)
        },
        isToggle: !0
    });
    let b = tK.useMemo(() => UG7(Z), [Z]);
    if (K) {
        if (b.length > 0) M.push({
            id: "mcp-servers-header",
            label: "MCP Servers:",
            action: () => {},
            isHeader: !0
        }), b.forEach(({
            serverName: S,
            tools: u
        }) => {
            let s = u.filter((c) => D.has(c.name)).length === u.length;
            M.push({
                id: `mcp-server-${S}`,
                label: `${s?G1.checkboxOn:G1.checkboxOff} ${S} (${u.length} tool${u.length===1?"":"s"})`,
                action: () => {
                    let c = u.map((v) => v.name);
                    z(c, !s)
                }
            })
        }), M.push({
            id: "tools-header",
            label: "Individual Tools:",
            action: () => {},
            isHeader: !0
        });
        Z.forEach((S) => {
            let u = S.name;
            if (S.name.startsWith("mcp__")) {
                let g = jF(S.name);
                u = g ? `${g.toolName} (${g.serverName})` : S.name
            }
            M.push({
                id: `tool-${S.name}`,
                label: `${D.has(S.name)?G1.checkboxOn:G1.checkboxOff} ${u}`,
                action: () => E(S.name)
            })
        })
    }
    return x1((S, u) => {
        if (u.return) {
            let g = M[I];
            if (g && !g.isHeader) g.action()
        } else if (u.escape)
            if (G) G();
            else B(Q);
        else if (u.upArrow) {
            let g = I - 1;
            while (g > 0 && M[g]?.isHeader) g--;
            W(Math.max(0, g))
        } else if (u.downArrow) {
            let g = I + 1;
            while (g < M.length - 1 && M[g]?.isHeader) g++;
            W(Math.min(M.length - 1, g))
        }
    }), tK.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, tK.default.createElement(C, {
        color: I === 0 ? "suggestion" : void 0,
        bold: I === 0
    }, I === 0 ? `${G1.pointer} ` : "  ", "[ Continue ]"), tK.default.createElement(C, {
        dimColor: !0
    }, "─".repeat(40)), M.slice(1).map((S, u) => {
        let g = u + 1 === I,
            s = S.isToggle,
            c = S.isHeader;
        return tK.default.createElement(tK.default.Fragment, {
            key: S.id
        }, s && tK.default.createElement(C, {
            dimColor: !0
        }, "─".repeat(40)), c && u > 0 && tK.default.createElement(T, {
            marginTop: 1
        }), tK.default.createElement(C, {
            color: c ? void 0 : g ? "suggestion" : void 0,
            dimColor: c,
            bold: s && g
        }, c ? "" : g ? `${G1.pointer} ` : "  ", s ? `[ ${S.label} ]` : S.label))
    }), tK.default.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, tK.default.createElement(C, {
        dimColor: !0
    }, F ? "All tools selected" : `${D.size} of ${Z.length} tools selected`)))
}
