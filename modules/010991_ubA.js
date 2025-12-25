function ubA({
    logs: A,
    maxHeight: Q = 1 / 0,
    forceWidth: B,
    onCancel: G,
    onSelect: Z,
    onLogsChanged: Y,
    initialSearchQuery: J,
    showAllProjects: X = !1,
    onToggleAllProjects: I,
    onAgenticSearch: W
}) {
    let K = KB(),
        V = B === void 0 ? K.columns : B,
        H = xQ(G),
        {
            isFocused: D,
            filterFocusSequences: F
        } = Mv(),
        E = Ym(),
        z = !1,
        [$] = A2(),
        L = BT($),
        N = xB.default.useMemo(() => (L0) => Iv(L0, L.warning), [L.warning]),
        M = !1,
        [R, j] = xB.default.useState(null),
        [P, b] = xB.default.useState(!1),
        [S, u] = xB.default.useState(J || ""),
        [g, s] = xB.default.useState(""),
        [c, v] = xB.default.useState(0),
        [d, e] = xB.default.useState(new Set),
        [QA, TA] = xB.default.useState(null),
        [wA, zA] = xB.default.useState("list"),
        [SA, _A] = xB.default.useState(null),
        YA = xB.default.useRef(null),
        [RA, EA] = xB.default.useState(0),
        [xA, DA] = xB.default.useState({
            status: "idle"
        }),
        [mA, AA] = xB.default.useState(!1),
        WA = xB.default.useRef(null),
        qA = xB.default.useDeferredValue(S),
        [$A, KA] = xB.default.useState("");
    xB.default.useEffect(() => {
        if (!qA) {
            KA("");
            return
        }
        let L0 = setTimeout(() => {
            KA(qA)
        }, 300);
        return () => clearTimeout(L0)
    }, [qA]);
    let [CA, kA] = xB.default.useState(null), [fA, Q1] = xB.default.useState(!1);
    xB.default.useEffect(() => {
        dg().then((L0) => j(L0))
    }, []);
    let W1 = xB.default.useMemo(() => new Map(A.map((L0) => [L0, q77(L0)])), [A]),
        MA = xB.default.useMemo(() => {
            return null
        }, [A, W1, !1]),
        tA = xB.default.useMemo(() => L77(A), [A]),
        m1 = tA.length > 0,
        _1 = xB.default.useMemo(() => m1 ? ["All", ...tA] : [], [m1, tA]);
    xB.default.useEffect(() => {
        if (_1.length > 0 && RA >= _1.length) EA(0)
    }, [_1.length, RA]);
    let H0 = _1[RA],
        AQ = H0 === "All" ? void 0 : H0,
        l0 = m1 ? 1 : 0,
        XQ = xB.default.useMemo(() => {
            let L0 = A;
            if (E) L0 = A.filter((S0) => {
                let U0 = h0(),
                    iQ = rJ(S0);
                if (U0 && iQ === U0) return !0;
                if (z50(S0.messages)) return !0;
                if (S0.messages.length === 0 && S0.firstPrompt !== "No prompt") return !0;
                return !1
            });
            if (AQ !== void 0) L0 = L0.filter((S0) => S0.tag === AQ);
            if (P && R) L0 = L0.filter((S0) => S0.gitBranch === R);
            return L0
        }, [A, E, AQ, P, R]),
        k1 = xB.default.useMemo(() => {
            if (!S) return XQ;
            let L0 = S.toLowerCase();
            return XQ.filter((S0) => {
                let U0 = Qc(S0).toLowerCase(),
                    iQ = (S0.gitBranch || "").toLowerCase(),
                    I1 = (S0.tag || "").toLowerCase();
                return U0.includes(L0) || iQ.includes(L0) || I1.includes(L0)
            })
        }, [XQ, S]);
    xB.default.useEffect(() => {}, [qA, $A, !1]), xB.default.useEffect(() => {
        kA(null), Q1(!1);
        return
    }, [$A, MA, !1]);
    let {
        filteredLogs: MQ,
        snippets: F1
    } = xB.default.useMemo(() => {
        let L0 = new Map,
            S0 = k1;
        if (CA && $A && CA.query === $A) {
            for (let I1 of CA.results)
                if (I1.searchableText) {
                    let cA = U77(I1.searchableText, $A, $77);
                    if (cA) L0.set(I1.log, cA)
                } let U0 = new Set(S0.map((I1) => I1.messages[0]?.uuid)),
                iQ = CA.results.map((I1) => I1.log).filter((I1) => !U0.has(I1.messages[0]?.uuid));
            S0 = [...S0, ...iQ]
        }
        return {
            filteredLogs: S0,
            snippets: L0
        }
    }, [k1, CA, $A]), $1 = xB.default.useMemo(() => {
        if (xA.status === "results" && xA.results.length > 0) return xA.results;
        return MQ
    }, [xA, MQ]), a1 = Math.max(30, V - 4), z0 = xB.default.useMemo(() => {
        if (!E) return [];
        let L0 = N77($1);
        return Array.from(L0.entries()).map(([S0, U0]) => {
            let iQ = U0[0],
                I1 = $1.indexOf(iQ),
                cA = F1.get(iQ),
                Y1 = cA ? mL0(cA, N) : null;
            if (U0.length === 1) {
                let TB = pL0(iQ, {
                    showProjectPath: X
                });
                return {
                    id: `log:${S0}:0`,
                    value: {
                        log: iQ,
                        indexInFiltered: I1
                    },
                    label: dL0(iQ, a1),
                    description: Y1 ? `${TB}
  ${Y1}` : TB,
                    dimDescription: !0
                }
            }
            let g1 = U0.length - 1,
                I0 = U0.slice(1).map((TB, m2) => {
                    let tB = $1.indexOf(TB),
                        W4 = F1.get(TB),
                        s2 = W4 ? mL0(W4, N) : null,
                        Z4 = pL0(TB, {
                            isChild: !0,
                            showProjectPath: X
                        });
                    return {
                        id: `log:${S0}:${m2+1}`,
                        value: {
                            log: TB,
                            indexInFiltered: tB
                        },
                        label: dL0(TB, a1, {
                            isChild: !0
                        }),
                        description: s2 ? `${Z4}
      ${s2}` : Z4,
                        dimDescription: !0
                    }
                }),
                UQ = pL0(iQ, {
                    showProjectPath: X
                });
            return {
                id: `group:${S0}`,
                value: {
                    log: iQ,
                    indexInFiltered: I1
                },
                label: dL0(iQ, a1, {
                    isGroupHeader: !0,
                    forkCount: g1
                }),
                description: Y1 ? `${UQ}
  ${Y1}` : UQ,
                dimDescription: !0,
                children: I0
            }
        })
    }, [E, $1, a1, X, F1, N]), m0 = xB.default.useMemo(() => {
        if (E) return [];
        return $1.map((L0, S0) => {
            let iQ = Qc(L0) + (L0.isSidechain ? " (sidechain)" : ""),
                I1 = cZ9(iQ, a1),
                cA = DqA(L0),
                Y1 = X && L0.projectPath ? ` · ${L0.projectPath}` : "",
                g1 = F1.get(L0),
                I0 = g1 ? mL0(g1, N) : null;
            return {
                label: I1,
                description: I0 ? `${cA}${Y1}
  ${I0}` : cA + Y1,
                dimDescription: !0,
                value: S0.toString()
            }
        })
    }, [E, $1, N, a1, X, F1]), j0 = QA?.value.log ?? null, FA = () => {
        if (!E || !j0) return "";
        let L0 = rJ(j0);
        if (!L0) return "";
        let S0 = $1.filter((cA) => rJ(cA) === L0);
        if (!(S0.length > 1)) return "";
        let iQ = d.has(L0);
        if (S0.indexOf(j0) > 0) return " · ← to collapse";
        return iQ ? " · ← to collapse" : " · → to expand"
    }, OA = xB.default.useCallback(async () => {
        let L0 = j0 ? rJ(j0) : void 0;
        if (!j0 || !L0) {
            zA("list"), s("");
            return
        }
        if (g.trim()) {
            if (await r81(L0, g.trim(), j0.fullPath), E && Y) Y()
        }
        zA("list"), s("")
    }, [j0, g, Y, E]), X1 = xB.default.useCallback(() => {
        zA("list"), n("tengu_session_search_toggled", {
            enabled: !1
        })
    }, []), O1 = xB.default.useCallback(() => {
        zA("search"), n("tengu_session_search_toggled", {
            enabled: !0
        })
    }, []), C1 = xB.default.useCallback(async () => {
        S.trim();
        return
    }, [S, W, !1, A]);
    xB.default.useEffect(() => {
        if (xA.status !== "idle" && xA.status !== "searching") {
            if (xA.status === "results" && xA.query !== S || xA.status === "error") DA({
                status: "idle"
            })
        }
    }, [S, xA]), xB.default.useEffect(() => {
        return () => {
            WA.current?.abort()
        }
    }, []);
    let z1 = xB.default.useRef(xA.status);
    xB.default.useEffect(() => {
        let L0 = z1.current;
        if (z1.current = xA.status, L0 === "searching" && xA.status === "results") {
            if (E && z0.length > 0) TA(z0[0]);
            else if (!E && $1.length > 0) {
                let S0 = $1[0];
                TA({
                    id: "0",
                    value: {
                        log: S0,
                        indexInFiltered: 0
                    },
                    label: ""
                })
            }
        }
    }, [xA.status, E, z0, $1]);
    let Y0 = xB.default.useCallback((L0) => {
            let S0 = parseInt(L0, 10),
                U0 = $1[S0];
            if (!U0 || YA.current === S0.toString()) return;
            YA.current = S0.toString(), TA({
                id: S0.toString(),
                value: {
                    log: U0,
                    indexInFiltered: S0
                },
                label: ""
            })
        }, [$1]),
        Z0 = xB.default.useCallback((L0) => {
            TA(L0)
        }, []);
    if (x1((L0, S0) => {
            if (wA === "preview") return;
            if (xA.status === "searching" && S0.escape) {
                WA.current?.abort(), DA({
                    status: "idle"
                }), n("tengu_agentic_search_cancelled", {});
                return
            }
            if (wA === "rename") {
                if (S0.escape) zA("list"), s("")
            } else if (wA === "search")
                if (S0.escape)
                    if (S.length > 0) u("");
                    else X1();
            else if (S0.return || S0.upArrow || S0.downArrow) X1(), S.trim();
            else if (S0.backspace || S0.delete)
                if (S.length === 0) X1();
                else u((U0) => U0.slice(0, -1));
            else {
                let U0 = F(L0, S0);
                if (U0 && !S0.ctrl && !S0.meta) u((iQ) => iQ + U0)
            } else {
                if (mA) {
                    if (S0.return) {
                        C1(), AA(!1);
                        return
                    } else if (S0.downArrow) {
                        AA(!1);
                        return
                    } else if (S0.upArrow) {
                        zA("search"), AA(!1);
                        return
                    } else if (S0.escape) {
                        u(""), AA(!1), G();
                        return
                    }
                }
                if (m1 && S0.tab) {
                    let I1 = S0.shift ? -1 : 1;
                    EA((cA) => {
                        let Y1 = (cA + _1.length + I1) % _1.length,
                            g1 = _1[Y1];
                        return n("tengu_session_tag_filter_changed", {
                            is_all: g1 === "All",
                            tag_count: tA.length
                        }), Y1
                    });
                    return
                }
                let U0 = !S0.ctrl && !S0.meta,
                    iQ = L0.toLowerCase();
                if (iQ === "a" && U0 && I) I(), n("tengu_session_all_projects_toggled", {
                    enabled: !X
                });
                else if (iQ === "b" && U0) {
                    let I1 = !P;
                    b(I1), n("tengu_session_branch_filter_toggled", {
                        enabled: I1
                    })
                } else if (iQ === "/" && U0) zA("search"), n("tengu_session_search_toggled", {
                    enabled: !0
                });
                else if (iQ === "r" && U0 && j0 && E) zA("rename"), s(""), n("tengu_session_rename_started", {});
                else if (iQ === "p" && U0 && j0 && E) _A(j0), zA("preview"), n("tengu_session_preview_opened", {
                    messageCount: j0.messageCount
                });
                else if (j0 && U0 && L0.length > 0 && !/^\s+$/.test(L0)) {
                    let I1 = F(L0, S0);
                    if (I1) zA("search"), u(I1), n("tengu_session_search_toggled", {
                        enabled: !0
                    })
                }
            }
        }, {
            isActive: !0
        }), A.length === 0) return null;
    if (wA === "preview" && SA && E) return xB.default.createElement(yZ9, {
        log: SA,
        onExit: () => {
            zA("list"), _A(null)
        },
        onSelect: Z
    });
    let J0 = [];
    if (P && R) J0.push(R);
    let QB = 8 + (J0.length > 0 && wA !== "search" ? 1 : 0) + l0,
        R2 = 2,
        B2 = Math.max(1, Math.floor((Q - QB - R2) / 3));
    return xB.default.createElement(T, {
        flexDirection: "column",
        height: Q - 1
    }, xB.default.createElement(T, {
        flexShrink: 0
    }, xB.default.createElement(C, {
        color: "suggestion"
    }, "─".repeat(V))), xB.default.createElement(T, {
        flexShrink: 0
    }, xB.default.createElement(C, null, " ")), m1 ? xB.default.createElement(uZ9, {
        tabs: _1,
        selectedIndex: RA,
        availableWidth: V,
        showAllProjects: X
    }) : xB.default.createElement(T, {
        flexShrink: 0
    }, xB.default.createElement(C, {
        bold: !0,
        color: "suggestion"
    }, "Resume Session")), xB.default.createElement(nDA, {
        query: S,
        isFocused: wA === "search",
        isTerminalFocused: D
    }), J0.length > 0 && wA !== "search" && xB.default.createElement(T, {
        flexShrink: 0,
        paddingLeft: 2
    }, xB.default.createElement(C, {
        dimColor: !0
    }, xB.default.createElement(uB, null, J0))), xB.default.createElement(T, {
        flexShrink: 0
    }, xB.default.createElement(C, null, " ")), xA.status === "searching" && xB.default.createElement(T, {
        paddingLeft: 1,
        flexShrink: 0
    }, xB.default.createElement(b9, null), xB.default.createElement(C, null, " Searching…")), xA.status === "results" && xA.results.length > 0 && xB.default.createElement(T, {
        paddingLeft: 1,
        marginBottom: 1,
        flexShrink: 0
    }, xB.default.createElement(C, {
        dimColor: !0,
        italic: !0
    }, "Claude found these results:")), xA.status === "results" && xA.results.length === 0 && xB.default.createElement(T, {
        paddingLeft: 1,
        marginBottom: 1,
        flexShrink: 0
    }, xB.default.createElement(C, {
        dimColor: !0,
        italic: !0
    }, "Claude found no additional results. Showing deep search:")), xA.status === "error" && xB.default.createElement(T, {
        paddingLeft: 1,
        marginBottom: 1,
        flexShrink: 0
    }, xB.default.createElement(C, {
        dimColor: !0,
        italic: !0
    }, "Search failed. Showing deep search:")), Boolean(S.trim()) && W && !1, xA.status === "searching" ? null : wA === "rename" && j0 ? xB.default.createElement(T, {
        paddingLeft: 2,
        flexDirection: "column"
    }, xB.default.createElement(C, {
        bold: !0
    }, "Rename session:"), xB.default.createElement(T, {
        paddingTop: 1
    }, xB.default.createElement(C6, {
        value: g,
        onChange: s,
        onSubmit: OA,
        placeholder: Qc(j0, "Enter new session name"),
        columns: V,
        cursorOffset: c,
        onChangeCursorOffset: v,
        showCursor: !0
    }))) : E ? xB.default.createElement(SZ9, {
        nodes: z0,
        onSelect: (L0) => {
            Z(L0.value.log)
        },
        onFocus: Z0,
        onCancel: G,
        focusNodeId: QA?.id,
        visibleOptionCount: B2,
        layout: "expanded",
        isDisabled: wA === "search" || mA,
        hideIndexes: !1,
        isNodeExpanded: (L0) => {
            if (wA === "search" || P) return !0;
            let S0 = typeof L0 === "string" && L0.startsWith("group:") ? L0.substring(6) : null;
            return S0 ? d.has(S0) : !1
        },
        onExpand: (L0) => {
            let S0 = typeof L0 === "string" && L0.startsWith("group:") ? L0.substring(6) : null;
            if (S0) e((U0) => new Set([...U0, S0])), n("tengu_session_group_expanded", {})
        },
        onCollapse: (L0) => {
            let S0 = typeof L0 === "string" && L0.startsWith("group:") ? L0.substring(6) : null;
            if (S0) e((U0) => {
                let iQ = new Set(U0);
                return iQ.delete(S0), iQ
            })
        },
        onUpFromFirstItem: O1
    }) : xB.default.createElement(x0, {
        options: m0,
        onChange: (L0) => {
            let S0 = parseInt(L0, 10),
                U0 = $1[S0];
            if (U0) Z(U0)
        },
        visibleOptionCount: B2,
        onCancel: G,
        onFocus: Y0,
        defaultFocusValue: QA?.id.toString(),
        layout: "expanded",
        isDisabled: wA === "search" || mA,
        onUpFromFirstItem: O1
    }), xB.default.createElement(T, {
        paddingLeft: 2
    }, H.pending ? xB.default.createElement(C, {
        dimColor: !0
    }, "Press ", H.keyName, " again to exit") : wA === "rename" ? xB.default.createElement(C, {
        dimColor: !0
    }, xB.default.createElement(uB, null, xB.default.createElement(M0, {
        shortcut: "Enter",
        action: "save"
    }), xB.default.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    }))) : xA.status === "searching" ? xB.default.createElement(C, {
        dimColor: !0
    }, "Searching with Claude… · Esc to cancel") : mA ? xB.default.createElement(C, {
        dimColor: !0
    }, "Enter to search · ↓ to skip · Esc to cancel") : wA === "search" ? xB.default.createElement(C, {
        dimColor: !0
    }, "Type to Search · Enter to select · Esc to clear") : xB.default.createElement(C, {
        dimColor: !0
    }, (I ? `A to show ${X?"current dir":"all projects"} · ` : "") + (R ? "B to toggle branch · " : "") + (E ? "P to preview · R to rename · " : "") + "Type to search" + " · Esc to cancel" + FA())))
}

