function o17({
    debug: A,
    ideSelection: Q,
    toolPermissionContext: B,
    setToolPermissionContext: G,
    apiKeyStatus: Z,
    commands: Y,
    agents: J,
    isLoading: X,
    verbose: I,
    messages: W,
    onAutoUpdaterResult: K,
    autoUpdaterResult: V,
    input: H,
    onInputChange: D,
    mode: F,
    onModeChange: E,
    stashedPrompt: z,
    setStashedPrompt: $,
    submitCount: L,
    onShowMessageSelector: N,
    mcpClients: M,
    pastedContents: R,
    setPastedContents: j,
    vimMode: P,
    setVimMode: b,
    showBashesDialog: S,
    setShowBashesDialog: u,
    showDiffDialog: g,
    setShowDiffDialog: s,
    tasksSelected: c,
    setTasksSelected: v,
    diffSelected: d,
    setDiffSelected: e,
    onExit: QA,
    getToolUseContext: TA,
    onSubmit: wA,
    isSearchingHistory: zA,
    setIsSearchingHistory: SA
}) {
    let _A = Xs(),
        [YA, RA] = U8.useState(!1),
        [EA, xA] = U8.useState({
            show: !1
        }),
        [DA, mA] = U8.useState(H.length),
        [AA, WA] = LQ(),
        {
            historyQuery: qA,
            setHistoryQuery: $A,
            historyMatch: KA,
            historyFailedMatch: CA
        } = Wt2((H1) => {
            let D1 = typeof H1 === "string" ? H1 : H1.display;
            $4(D1)
        }, H, D, mA, DA, E, F, zA, SA),
        kA = U8.useRef(r17(W)),
        [fA, Q1] = U8.useState(!1),
        [W1, MA] = U8.useState(!1),
        [tA, m1] = U8.useState(!1),
        [_1, H0] = U8.useState(!1),
        [AQ, l0] = U8.useState(!1),
        [XQ, k1] = U8.useState(!1),
        [MQ, F1] = U8.useState(!1),
        [$1, a1] = U8.useState(!1),
        [z0, m0] = U8.useState(0),
        j0 = U8.useMemo(() => {
            let H1 = H.indexOf(`
`);
            if (H1 === -1) return !0;
            return DA <= H1
        }, [H, DA]),
        FA = U8.useMemo(() => Object.values(R).filter((H1) => H1.type === "image"), [R]),
        OA = U8.useMemo(() => {
            return []
        }, [AA.teamContext]),
        {
            suggestion: X1,
            markAccepted: O1,
            logOutcomeAtSubmission: C1,
            markShown: z1
        } = Ht2({
            inputValue: H,
            isAssistantResponding: X
        }),
        Y0 = U8.useMemo(() => zA && KA ? K0A(typeof KA === "string" ? KA : KA.display) : H, [zA, KA, H]),
        Z0 = U8.useMemo(() => LX1(Y0), [Y0]),
        J0 = U8.useMemo(() => al2(Y0), [Y0]),
        $Q = U8.useMemo(() => {
            let H1 = [];
            if (zA && KA && !CA) H1.push({
                start: DA,
                end: DA + qA.length,
                style: {
                    type: "solid",
                    color: "warning"
                },
                priority: 20
            });
            if (Z0.length > 0) {
                let D1 = cyA(Y0);
                if (D1.level !== "none") {
                    let j1 = dyA[D1.level],
                        a0 = Uv2[D1.level];
                    for (let KQ of Z0) H1.push({
                        start: KQ.start,
                        end: KQ.end,
                        style: pyA(KQ.word) ? {
                            type: "rainbow",
                            useShimmer: !0
                        } : {
                            type: "shimmer",
                            baseColor: j1,
                            shimmerColor: a0
                        },
                        priority: 10
                    })
                }
            }
            for (let D1 of J0) H1.push({
                start: D1.start,
                end: D1.end,
                style: {
                    type: "solid",
                    color: "warning"
                },
                priority: 15
            });
            return H1
        }, [zA, qA, KA, CA, DA, Z0, J0, Y0]),
        {
            addNotification: yB,
            removeNotification: QB
        } = l8();
    U8.useEffect(() => {
        if (!Z0.length) return;
        if (Z0.length && !AA.thinkingEnabled) yB({
            key: "thinking-toggled-via-keyword",
            jsx: r2.createElement(C, {
                color: "suggestion"
            }, "Thinking on"),
            priority: "immediate",
            timeoutMs: 3000
        })
    }, [yB, AA.thinkingEnabled, WA, Z0.length]);
    let R2 = U8.useRef(H.length),
        B2 = U8.useRef(H.length),
        L0 = U8.useCallback(() => {
            QB("stash-hint")
        }, [QB]);
    U8.useEffect(() => {
        let H1 = R2.current,
            D1 = B2.current,
            j1 = H.length;
        if (R2.current = j1, j1 > D1) {
            B2.current = j1;
            return
        }
        if (j1 === 0) {
            B2.current = 0;
            return
        }
        let a0 = D1 >= 20 && j1 <= 5,
            KQ = H1 >= 20 && j1 <= 5;
        if (a0 && !KQ) {
            if (!b1().hasUsedStash) yB({
                key: "stash-hint",
                jsx: r2.createElement(C, {
                    dimColor: !0
                }, "Tip: ", r2.createElement(M0, {
                    shortcut: "ctrl+s",
                    action: "stash"
                })),
                priority: "immediate",
                timeoutMs: PW1
            });
            B2.current = j1
        }
    }, [H.length, yB]);
    let {
        pushToBuffer: S0,
        undo: U0,
        canUndo: iQ,
        clearBuffer: I1
    } = il2({
        maxBufferSize: 50,
        debounceMs: 1000
    });
    ns2({
        input: H,
        pastedContents: R,
        onInputChange: D,
        setCursorOffset: mA,
        setPastedContents: j
    });
    let cA = es2({
            input: H,
            submitCount: L
        }),
        Y1 = U8.useCallback((H1) => {
            if (H1 === "?") {
                n("tengu_help_toggled", {}), Q1((aB) => !aB);
                return
            }
            Q1(!1), L0(), Iv2();
            let D1 = H1.length === H.length + 1,
                j1 = DA === 0,
                a0 = xg(H1);
            if (D1 && j1 && a0 !== "prompt") {
                E(a0);
                return
            }
            let KQ = H1.replaceAll("\t", "    ");
            if (H !== KQ) S0(H, DA, R);
            v(!1), e(!1), MA(!1), D(KQ)
        }, [D, E, H, DA, S0, R, v, e, MA, L0]),
        {
            resetHistory: g1,
            onHistoryUp: I0,
            onHistoryDown: UQ,
            dismissSearchHint: TB,
            historyIndex: m2
        } = Ac2((H1, D1, j1) => {
            Y1(H1), E(D1), j(j1)
        }, H, R, mA);
    U8.useEffect(() => {
        if (zA) TB()
    }, [zA, TB]);

    function tB(H1) {
        v(H1 === "tasks"), e(H1 === "diff")
    }

    function W4() {
        if (T9.length > 1) return;
        if (AA.queuedCommands.some((D1) => ZG1(D1.mode))) {
            q8();
            return
        }
        if (d) {
            if (Object.values(AA.tasks).filter((j1) => j1.status === "running").length > 0) tB("tasks");
            else if (OA.length > 0) MA(!0), tB("none");
            else tB("none");
            return
        }
        if (W1) {
            let D1 = Object.values(AA.tasks).filter((j1) => j1.status === "running").length;
            MA(!1), tB(D1 > 0 ? "tasks" : "none");
            return
        }
        if (c) {
            tB("none");
            return
        }
        if (j0 && FA.length > 0 && !$1) {
            a1(!0), m0(FA.length - 1);
            return
        }
        I0()
    }

    function s2() {
        if (T9.length > 1) return;
        if ($1) return;
        let H1 = Object.values(AA.tasks).filter((a0) => a0.status === "running").length;
        if (c) {
            if (OA.length > 0) MA(!0), tB("none");
            return
        }
        if (W1) return;
        if (d) return;
        let D1 = UQ(),
            j1 = OA.length > 0;
        if (D1) {
            if (H1 > 0) {
                if (tB("tasks"), MA(!1), !b1().hasSeenTasksHint) d0((KQ) => {
                    if (KQ.hasSeenTasksHint === !0) return KQ;
                    return {
                        ...KQ,
                        hasSeenTasksHint: !0
                    }
                })
            } else if (j1) MA(!0), tB("none")
        }
    }
    let [Z4, K8] = U8.useState({
        suggestions: [],
        selectedSuggestion: -1,
        commandArgumentHint: void 0
    }), $4 = U8.useCallback(async (H1, D1 = !1) => {
        if (c || W1 || d) return;
        if (H1.trim() === "" && AA.promptSuggestion.text && AA.promptSuggestion.shownAt > 0) O1(), H1 = AA.promptSuggestion.text;
        let j1 = Object.values(R).some((KQ) => KQ.type === "image");
        if (H1.trim() === "" && !j1) return;
        let a0 = Z4.suggestions.length > 0 && Z4.suggestions.every((KQ) => KQ.description === "directory");
        if (Z4.suggestions.length > 0 && !D1 && !a0) return;
        if (AA.promptSuggestion.text && AA.promptSuggestion.shownAt > 0) C1(H1);
        QB("stash-hint"), await wA(H1, {
            setCursorOffset: mA,
            clearBuffer: I1,
            resetHistory: g1
        })
    }, [AA.promptSuggestion, c, W1, d, Z4.suggestions, wA, I1, g1, C1, O1, R, QB]), {
        suggestions: T9,
        selectedSuggestion: n6,
        commandArgumentHint: K4
    } = Wl2({
        commands: Y,
        onInputChange: D,
        onSubmit: $4,
        setCursorOffset: mA,
        input: H,
        cursorOffset: DA,
        mode: F,
        agents: J,
        setSuggestionsState: K8,
        suggestionsState: Z4,
        suppressSuggestions: zA || m2 > 0,
        markAccepted: O1
    }), f5 = F === "prompt" && T9.length === 0 && X1;
    if (f5) z1();
    if (AA.promptSuggestion.text && !X1 && AA.promptSuggestion.shownAt === 0) KS("timing", AA.promptSuggestion.text), WA((H1) => ({
        ...H1,
        promptSuggestion: {
            text: null,
            promptId: null,
            shownAt: 0,
            acceptedAt: 0,
            generationRequestId: null
        }
    }));

    function s8(H1, D1, j1) {
        n("tengu_paste_image", {}), E("prompt");
        let a0 = kA.current++,
            KQ = {
                id: a0,
                type: "image",
                content: H1,
                mediaType: D1 || "image/png",
                dimensions: j1
            };
        uo2(KQ), setTimeout(() => PU0(KQ), 0), j((aB) => ({
            ...aB,
            [a0]: KQ
        }))
    }

    function a6(H1) {
        let D1 = wX(H1).replace(/\r/g, `
`).replaceAll("\t", "    "),
            j1 = JA1(D1),
            a0 = Math.min(h4 - 10, 2);
        if (D1.length > AA1 || j1 > a0) {
            let KQ = kA.current++,
                aB = {
                    id: KQ,
                    type: "text",
                    content: D1
                };
            j((eB) => ({
                ...eB,
                [KQ]: aB
            })), a9(QFB(KQ, j1))
        } else a9(D1)
    }

    function a9(H1) {
        S0(H, DA, R);
        let D1 = H.slice(0, DA) + H1 + H.slice(DA);
        D(D1), mA(DA + H1.length)
    }
    let f4 = _g(() => {}, () => N()),
        q8 = U8.useCallback(async () => {
            let H1 = await YG1(H, DA, async () => new Promise((D1) => WA((j1) => {
                return D1(j1), j1
            })), WA);
            if (!H1) return !1;
            return D(H1.text), E("prompt"), mA(H1.cursorOffset), !0
        }, [WA, D, E, H, DA]);
    cl2(M, function(H1) {
        n("tengu_ext_at_mentioned", {});
        let D1, j1 = wt2.relative(t1(), H1.filePath);
        if (H1.lineStart && H1.lineEnd) D1 = H1.lineStart === H1.lineEnd ? `@${j1}#L${H1.lineStart} ` : `@${j1}#L${H1.lineStart}-${H1.lineEnd} `;
        else D1 = `@${j1} `;
        let a0 = H[DA - 1] ?? " ";
        if (!/\s/.test(a0)) D1 = ` ${D1}`;
        a9(D1)
    }), x1((H1, D1) => {
        if (g) return;
        if (kQ() === "macos" && H1 in vi1) {
            let j1 = vi1[H1];
            yB({
                key: "option-meta-hint",
                jsx: r2.createElement(C, {
                    dimColor: !0
                }, "To enable ", j1, ", run /terminal-setup"),
                priority: "immediate",
                timeoutMs: 5000
            })
        }
        if ($1) {
            if (D1.leftArrow) {
                m0((j1) => j1 > 0 ? j1 - 1 : FA.length - 1);
                return
            }
            if (D1.rightArrow) {
                m0((j1) => j1 < FA.length - 1 ? j1 + 1 : 0);
                return
            }
            if (D1.backspace || D1.delete) {
                let j1 = FA[z0];
                if (j1) j((a0) => {
                    let KQ = {
                        ...a0
                    };
                    return delete KQ[j1.id], KQ
                });
                a1(!1), m0(0);
                return
            }
            if (D1.downArrow || D1.escape) {
                a1(!1);
                return
            }
            return
        }
        if (D1.ctrl && H1 === "_") {
            if (iQ) {
                v9("ctrl-underscore");
                let j1 = U0();
                if (j1) D(j1.text), mA(j1.cursorOffset), j(j1.pastedContents)
            }
            return
        }
        if (D1.ctrl && H1.toLowerCase() === "g") {
            n("tengu_external_editor_used", {}), v9("external-editor"), l0(!0);
            let j1 = sI1(H);
            if (l0(!1), j1 !== null && j1 !== H) S0(H, DA, R), D(j1), mA(j1.length);
            return
        }
        if (D1.ctrl && H1.toLowerCase() === "s") {
            if (H.trim() === "" && z !== void 0) D(z.text), mA(z.cursorOffset), $(void 0);
            else if (H.trim() !== "") $({
                text: H,
                cursorOffset: DA
            }), D(""), mA(0), v9("prompt-stash"), d0((j1) => {
                if (j1.hasUsedStash) return j1;
                return {
                    ...j1,
                    hasUsedStash: !0
                }
            });
            return
        }
        if (D1.return && c) {
            u(!0), tB("none");
            return
        }
        if (D1.return, D1.return && W1) {
            m1(!0), MA(!1);
            return
        }
        if (c && D1.rightArrow) {
            if (OA.length > 0) {
                v(!1), MA(!0);
                return
            }
        }
        if (W1 && D1.leftArrow) {
            if (Object.values(AA.tasks).filter((a0) => a0.status === "running").length > 0) {
                MA(!1), v(!0);
                return
            }
        }
        if (DA === 0 && (D1.escape || D1.backspace || D1.delete)) E("prompt"), Q1(!1);
        if (fA && H === "" && (D1.backspace || D1.delete)) Q1(!1);
        if (jC.check(H1, D1)) {
            let j1 = Rl2(B, AA.teamContext);
            if (n("tengu_mode_cycle", {
                    to: j1
                }), B.mode === "plan" && j1 !== "plan") df(!0);
            if (rp(B.mode, j1), B.mode === "delegate" && j1 !== "delegate") YP0(!0), chA(!0);
            if (j1 === "plan") d0((KQ) => ({
                ...KQ,
                lastPlanModeUse: Date.now()
            }));
            if (j1 === "acceptEdits") v9("auto-accept-mode");
            let a0 = WW(B, {
                type: "setMode",
                mode: j1,
                destination: "session"
            });
            if (G(a0), fA) Q1(!1);
            return
        }
        if (KA1.check(H1, D1)) {
            if (k1((j1) => !j1), fA) Q1(!1);
            return
        }
        if (VA1.check(H1, D1)) {
            if (F1((j1) => !j1), fA) Q1(!1);
            return
        }
        if (D1.escape) {
            if (c || W1 || d) {
                tB("none"), MA(!1);
                return
            }
            if (AA.queuedCommands.some((a0) => ZG1(a0.mode))) {
                q8();
                return
            }
            if (W.length > 0 && !H && !X) f4()
        }
        if (D1.return && fA) Q1(!1)
    });
    let {
        columns: v3,
        rows: h4
    } = KB(), IG = v3 - 3, h5 = a17(), v8 = (() => {
        if (!f5 || !X1) return cA;
        let H1 = Vt2,
            D1 = wX(X1).length,
            j1 = wX(H1).length,
            a0 = 3,
            KQ = IG;
        if (D1 + j1 + a0 > KQ) return X1;
        let aB = KQ - D1 - j1;
        return X1 + " ".repeat(aB) + V1.dim(H1)
    })(), k8 = U8.useMemo(() => {
        let H1 = H.split(`
`);
        for (let D1 of H1)
            if (D1.length > IG) return !0;
        return H1.length > 1
    }, [H, IG]), aA = U8.useCallback((H1) => {
        WA((D1) => ({
            ...D1,
            mainLoopModel: H1,
            mainLoopModelForSession: null
        })), k1(!1), n("tengu_model_picker_hotkey", {
            model: H1
        })
    }, [WA]), XA = U8.useCallback(() => {
        k1(!1)
    }, []), GA = U8.useMemo(() => {
        if (!XQ) return null;
        return r2.createElement(T, {
            flexDirection: "column",
            marginTop: 1
        }, r2.createElement(jDA, {
            initial: AA.mainLoopModel,
            sessionModel: AA.mainLoopModelForSession,
            onSelect: aA,
            onCancel: XA,
            isStandaloneCommand: !0
        }))
    }, [XQ, AA.mainLoopModel, AA.mainLoopModelForSession, aA, XA]), vA = U8.useCallback((H1) => {
        WA((D1) => ({
            ...D1,
            thinkingEnabled: H1
        })), F1(!1), n("tengu_thinking_toggled_hotkey", {
            enabled: H1
        }), yB({
            key: "thinking-toggled-hotkey",
            jsx: r2.createElement(C, {
                color: H1 ? "suggestion" : void 0,
                dimColor: !H1
            }, "Thinking ", H1 ? "on" : "off"),
            priority: "immediate",
            timeoutMs: 3000
        })
    }, [WA, yB]), uA = U8.useCallback(() => {
        F1(!1)
    }, []), dA = U8.useMemo(() => {
        if (!MQ) return null;
        return r2.createElement(T, {
            flexDirection: "column",
            marginTop: 1
        }, r2.createElement(Ft2, {
            currentValue: AA.thinkingEnabled,
            onSelect: vA,
            onCancel: uA,
            isMidConversation: W.some((H1) => H1.type === "assistant")
        }))
    }, [MQ, AA.thinkingEnabled, vA, uA, W.length]);
    if (S) return r2.createElement(hK1, {
        onDone: () => {
            u(!1)
        },
        toolUseContext: TA(W, [], new AbortController, [], void 0, _A)
    });
    if (GA) return GA;
    if (dA) return dA;
    let N1 = {
            multiline: !0,
            onSubmit: $4,
            onChange: Y1,
            value: KA ? K0A(typeof KA === "string" ? KA : KA.display) : H,
            onHistoryUp: W4,
            onHistoryDown: s2,
            onHistoryReset: g1,
            placeholder: v8,
            onExit: QA,
            onExitMessage: (H1, D1) => xA({
                show: H1,
                key: D1
            }),
            onImagePaste: s8,
            columns: IG,
            disableCursorMovementForUpDownKeys: T9.length > 0,
            cursorOffset: DA,
            onChangeCursorOffset: mA,
            onPaste: a6,
            onIsPastingChange: H0,
            focus: !zA && !$1,
            showCursor: !c && !W1 && !d && !zA && !$1,
            argumentHint: K4,
            onUndo: iQ ? () => {
                let H1 = U0();
                if (H1) D(H1.text), mA(H1.cursorOffset), j(H1.pastedContents)
            } : void 0,
            highlights: $Q
        },
        v1 = () => {
            let H1 = {
                bash: "bashBorder",
                background: "background"
            };
            if (H1[F]) return H1[F];
            let D1 = i17();
            if (D1 && Sk.includes(D1)) return Ro[D1];
            return "promptBorder"
        };
    if (AQ) return r2.createElement(T, {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        borderColor: v1(),
        borderDimColor: !0,
        borderStyle: "round",
        borderLeft: !1,
        borderRight: !1,
        borderBottom: !0,
        width: "100%"
    }, r2.createElement(C, {
        dimColor: !0,
        italic: !0
    }, "Save and close editor to continue..."));
    let u1 = $DA() ? r2.createElement(b$0, {
        ...N1,
        initialMode: P,
        onModeChange: b,
        isLoading: X
    }) : r2.createElement(C6, {
        ...N1
    });
    return r2.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, r2.createElement(Yt2, null), r2.createElement(n17, null), r2.createElement(Xt2, {
        hasStash: z !== void 0
    }), r2.createElement($t2, {
        pastedContents: R,
        isSelected: $1,
        selectedIndex: z0
    }), h5 ? r2.createElement(r2.Fragment, null, r2.createElement(C, {
        color: h5.bgColor
    }, "─".repeat(Math.max(0, v3 - h5.text.length - 4)), r2.createElement(C, {
        backgroundColor: h5.bgColor,
        color: "inverseText"
    }, " ", h5.text, " "), "──"), r2.createElement(T, {
        flexDirection: "row",
        width: "100%"
    }, r2.createElement(Zw0, {
        mode: F,
        isLoading: X,
        hideAgentPrefix: !0
    }), r2.createElement(T, {
        flexGrow: 1,
        flexShrink: 1
    }, u1)), r2.createElement(C, {
        color: h5.bgColor
    }, "─".repeat(v3))) : r2.createElement(T, {
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "flex-start",
        borderColor: v1(),
        borderDimColor: !0,
        borderStyle: "round",
        borderLeft: !1,
        borderRight: !1,
        borderBottom: !0,
        width: "100%"
    }, r2.createElement(Zw0, {
        mode: F,
        isLoading: X
    }), r2.createElement(T, {
        flexGrow: 1,
        flexShrink: 1
    }, u1)), r2.createElement(dl2, {
        apiKeyStatus: Z,
        debug: A,
        exitMessage: EA,
        vimMode: P,
        mode: F,
        autoUpdaterResult: V,
        isAutoUpdating: YA,
        verbose: I,
        onAutoUpdaterResult: K,
        onChangeIsUpdating: RA,
        suggestions: T9,
        selectedSuggestion: n6,
        toolPermissionContext: B,
        helpOpen: fA,
        suppressHint: H.length > 0,
        tasksSelected: c,
        teamsSelected: W1,
        diffSelected: d,
        ideSelection: Q,
        mcpClients: M,
        isPasting: _1,
        isInputWrapped: k8,
        messages: W,
        isSearching: zA,
        historyQuery: qA,
        setHistoryQuery: $A,
        historyFailedMatch: CA
    }))
}

