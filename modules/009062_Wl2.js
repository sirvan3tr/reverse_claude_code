function Wl2({
    commands: A,
    onInputChange: Q,
    onSubmit: B,
    setCursorOffset: G,
    input: Z,
    cursorOffset: Y,
    mode: J,
    agents: X,
    setSuggestionsState: I,
    suggestionsState: {
        suggestions: W,
        selectedSuggestion: K,
        commandArgumentHint: V
    },
    suppressSuggestions: H = !1,
    markAccepted: D
}) {
    let {
        addNotification: F
    } = l8(), [E, z] = Kq.useState("none"), [$, L] = Kq.useState(void 0), [N] = LQ(), M = Gs(), R = Kq.useRef(Y);
    R.current = Y;
    let j = Kq.useRef(""),
        P = Kq.useCallback(() => {
            I(() => ({
                commandArgumentHint: void 0,
                suggestions: [],
                selectedSuggestion: -1
            })), z("none"), L(void 0)
        }, [I]),
        b = Kq.useCallback(async (c, v = !1) => {
            j.current = c;
            let d = await P$0(c, N.mcp.resources, X, v, N.mcp.clients);
            if (j.current !== c) return;
            if (d.length === 0) {
                I(() => ({
                    commandArgumentHint: void 0,
                    suggestions: [],
                    selectedSuggestion: -1
                })), z("none"), L(void 0);
                return
            }
            I((e) => ({
                commandArgumentHint: void 0,
                suggestions: d,
                selectedSuggestion: QkA(e.suggestions, e.selectedSuggestion, d)
            })), z(d.length > 0 ? "file" : "none"), L(void 0)
        }, [N.mcp.resources, N.mcp.clients, I, z, L, X]),
        S = RYA(b, 200),
        u = Kq.useCallback(async (c, v) => {
            let d = v ?? R.current;
            if (H) {
                S.cancel(), P();
                return
            }
            let e = c.substring(0, d).match(/(^|\s)@([a-zA-Z0-9_\-./\\()[\]~]*|"[^"]*"?)$/),
                QA = d === c.length && d > 0 && c.length > 0 && c[d - 1] === " ";
            if (J === "prompt" && HDA(c) && d > 0) {
                let TA = qs5(c);
                if (TA && TA.commandName === "add-dir" && TA.args) {
                    let {
                        args: wA
                    } = TA;
                    if (wA.match(/\s+$/)) {
                        S.cancel(), P();
                        return
                    }
                    let zA = await Mc2(wA);
                    if (zA.length > 0) {
                        I((SA) => ({
                            suggestions: zA,
                            selectedSuggestion: QkA(SA.suggestions, SA.selectedSuggestion, zA),
                            commandArgumentHint: void 0
                        })), z("directory");
                        return
                    }
                    S.cancel(), P();
                    return
                }
                if (TA && TA.commandName === "resume" && TA.args !== void 0 && c.includes(" ")) {
                    let {
                        args: wA
                    } = TA, SA = (await FWA(wA, {
                        limit: 10
                    })).map((_A) => {
                        let YA = rJ(_A);
                        return {
                            id: `resume-title-${YA}`,
                            displayText: _A.customTitle,
                            description: DqA(_A),
                            metadata: {
                                sessionId: YA
                            }
                        }
                    });
                    if (SA.length > 0) {
                        I((_A) => ({
                            suggestions: SA,
                            selectedSuggestion: QkA(_A.suggestions, _A.selectedSuggestion, SA),
                            commandArgumentHint: void 0
                        })), z("custom-title");
                        return
                    }
                    P();
                    return
                }
            }
            if (J === "prompt" && HDA(c) && d > 0 && !Ns5(QA, c)) {
                let TA = Nc2(c, A),
                    wA = void 0;
                if (c.length > 1) {
                    let zA = c.endsWith(" ") ? c.slice(1, -1) : c.slice(1),
                        SA = A.find((_A) => _A.userFacingName() === zA && _A.argumentHint);
                    if (SA?.argumentHint) wA = SA.argumentHint
                }
                if (I((zA) => ({
                        commandArgumentHint: wA,
                        suggestions: TA,
                        selectedSuggestion: QkA(zA.suggestions, zA.selectedSuggestion, TA)
                    })), z(TA.length > 0 ? "command" : "none"), TA.length > 0) {
                    let zA = Math.max(...TA.map((SA) => SA.displayText.length));
                    L(zA + 5)
                }
                return
            }
            if (E === "command") S.cancel(), P();
            if (E === "custom-title") P();
            if (e) {
                let TA = CDA(c, d, !0);
                if (TA && TA.token.startsWith("@")) {
                    let wA = Il2(TA);
                    if (j.current === wA) return;
                    S(wA, !0);
                    return
                }
            }
            if (E === "file") {
                let TA = CDA(c, d, !0);
                if (TA) {
                    let wA = Il2(TA);
                    if (j.current === wA) return;
                    S(wA, !1)
                } else S.cancel(), P()
            }
            if (E === "shell") {
                let TA = W[0]?.metadata?.inputSnapshot;
                if (J !== "bash" || c !== TA) S.cancel(), P()
            }
        }, [E, A, I, P, S, J, H, W]);
    Kq.useEffect(() => {
        u(Z)
    }, [Z, u]);
    let g = Kq.useCallback(async () => {
            if (W.length > 0) {
                v9("tab-completion"), S.cancel();
                let c = K === -1 ? 0 : K,
                    v = W[c];
                if (v && Jl2(v)) return;
                if (E === "command" && c < W.length) {
                    if (v) D$0(v, !1, A, Q, G, B), P()
                } else if (E === "custom-title" && W.length > 0) {
                    if (v) {
                        let d = Xl2(v);
                        Q(d), G(d.length), P()
                    }
                } else if (E === "directory" && W.length > 0) {
                    let d = W[c];
                    if (d) {
                        let e = Z.indexOf(" "),
                            TA = Z.slice(0, e + 1) + d.id + "/";
                        Q(TA), G(TA.length), I((wA) => ({
                            ...wA,
                            commandArgumentHint: void 0
                        })), u(TA, TA.length)
                    }
                } else if (E === "shell" && W.length > 0) {
                    let d = W[c];
                    if (d) {
                        let e = d.metadata;
                        y$0(d, Z, Y, Q, G, e?.completionType), P()
                    }
                } else if (E === "file" && W.length > 0) {
                    let d = CDA(Z, Y, !0);
                    if (!d) {
                        P();
                        return
                    }
                    let e = xc2(W),
                        QA = d.token.startsWith("@"),
                        TA;
                    if (d.isQuoted) TA = d.token.slice(2).replace(/"$/, "").length;
                    else if (QA) TA = d.token.length - 1;
                    else TA = d.token.length;
                    if (e.length > TA) {
                        let wA = x$0({
                            displayText: e,
                            mode: J,
                            hasAtPrefix: QA,
                            needsQuotes: !1,
                            isQuoted: d.isQuoted,
                            isComplete: !1
                        });
                        uW1(wA, Z, d.token, d.startPos, Q, G), u(Z.replace(d.token, wA), Y)
                    } else if (c < W.length) {
                        let wA = W[c];
                        if (wA) {
                            let zA = wA.displayText.includes(" "),
                                SA = x$0({
                                    displayText: wA.displayText,
                                    mode: J,
                                    hasAtPrefix: QA,
                                    needsQuotes: zA,
                                    isQuoted: d.isQuoted,
                                    isComplete: !0
                                });
                            uW1(SA, Z, d.token, d.startPos, Q, G), P()
                        }
                    }
                }
            } else if (Z.trim() !== "") {
                let c, v;
                if (J === "bash") {
                    c = "shell";
                    let d = await ws5(Z, Y);
                    if (d.length === 1) {
                        let e = d[0];
                        if (e) {
                            let QA = e.metadata;
                            y$0(e, Z, Y, Q, G, QA?.completionType)
                        }
                        v = []
                    } else v = d
                } else {
                    c = "file";
                    let d = CDA(Z, Y, !0);
                    if (d) {
                        let e = d.token.startsWith("@"),
                            QA = e ? d.token.substring(1) : d.token;
                        v = await P$0(QA, N.mcp.resources, X, e, N.mcp.clients)
                    } else v = []
                }
                if (v.length > 0) I((d) => ({
                    commandArgumentHint: void 0,
                    suggestions: v,
                    selectedSuggestion: QkA(d.suggestions, d.selectedSuggestion, v)
                })), z(c), L(void 0)
            }
        }, [W, K, Z, E, A, J, Q, G, B, P, Y, u, N.mcp.resources, N.mcp.clients, I, X, S]),
        s = Kq.useCallback(() => {
            if (K < 0 || W.length === 0) return;
            let c = W[K];
            if (c && Jl2(c)) {
                let v = c.metadata;
                if (v?.serverName) {
                    let d = v.enabled;
                    M(v.serverName);
                    let e = d ? "disabled" : "enabled";
                    F({
                        key: `mcp-server-toggle-${v.serverName}`,
                        jsx: F4A.createElement(C, null, "MCP server '", v.serverName, "' ", e, ". Use", " ", F4A.createElement(C, {
                            color: "suggestion"
                        }, "/mcp"), " to manage servers."),
                        priority: "immediate",
                        timeoutMs: 3000
                    });
                    let QA = CDA(Z, Y, !0);
                    if (QA) {
                        let TA = Z.substring(0, QA.startPos) + Z.substring(QA.startPos + QA.token.length);
                        Q(TA), G(QA.startPos)
                    }
                    S.cancel(), P()
                }
                return
            }
            if (E === "command" && K < W.length) {
                if (c) D$0(c, !0, A, Q, G, B), S.cancel(), P()
            } else if (E === "custom-title" && K < W.length) {
                if (c) {
                    let v = Xl2(c);
                    Q(v), G(v.length), B(v, !0), S.cancel(), P()
                }
            } else if (E === "shell" && K < W.length) {
                let v = W[K];
                if (v) {
                    let d = v.metadata;
                    y$0(v, Z, Y, Q, G, d?.completionType), S.cancel(), P()
                }
            } else if (E === "file" && K < W.length) {
                let v = CDA(Z, Y, !0);
                if (v) {
                    if (c) {
                        let d = v.token.startsWith("@"),
                            e = c.displayText.includes(" "),
                            QA = x$0({
                                displayText: c.displayText,
                                mode: J,
                                hasAtPrefix: d,
                                needsQuotes: e,
                                isQuoted: v.isQuoted,
                                isComplete: !0
                            });
                        uW1(QA, Z, v.token, v.startPos, Q, G), S.cancel(), P()
                    }
                }
            }
        }, [W, K, E, A, Z, Y, J, Q, G, B, P, M, F, S]);
    return x1((c, v) => {
        if (v.tab && !v.shift) {
            if (W.length > 0) {
                g();
                return
            }
            let d = N.promptSuggestion.text,
                e = N.promptSuggestion.shownAt;
            if (d && e > 0 && Z === "") {
                D(), Q(d), G(d.length);
                return
            }
            if (Z.trim() === "") F({
                key: "thinking-toggle-hint",
                jsx: F4A.createElement(C, {
                    dimColor: !0
                }, "Use ", VA1.displayText, " to toggle thinking"),
                priority: "immediate",
                timeoutMs: 3000
            });
            return
        }
        if (W.length === 0) return;
        if (v.downArrow || v.ctrl && c === "n") {
            I((d) => ({
                ...d,
                selectedSuggestion: d.selectedSuggestion >= W.length - 1 ? 0 : d.selectedSuggestion + 1
            }));
            return
        }
        if (v.upArrow || v.ctrl && c === "p") {
            I((d) => ({
                ...d,
                selectedSuggestion: d.selectedSuggestion <= 0 ? W.length - 1 : d.selectedSuggestion - 1
            }));
            return
        }
        if (v.return) s();
        if (v.escape) S.cancel(), P()
    }), {
        suggestions: W,
        selectedSuggestion: K,
        suggestionType: E,
        maxColumnWidth: $,
        commandArgumentHint: V
    }
}
