var MainApp = O(() => {
    return async function mDA({
        commands: A,
        debug: Q,
        initialPrompt: B,
        initialTools: G,
        initialMessages: Z,
        initialFileHistorySnapshots: Y,
        mcpClients: J,
        dynamicMcpConfig: X,
        mcpCliEndpoint: I,
        autoConnectIdeFlag: W,
        strictMcpConfig: K = !1,
        systemPrompt: V,
        appendSystemPrompt: H,
        onBeforeQuery: D,
        onTurnComplete: F,
        disabled: E = !1,
        mainThreadAgentDefinition: z,
        disableSlashCommands: $ = !1
    }) {
        let [L, N] = LQ(), {
            toolPermissionContext: M,
            verbose: R,
            mcp: j,
            plugins: P,
            agentDefinitions: b
        } = L, S = Xs(), u = oQ.useMemo(() => Mz(M), [M]);
        CA9();
        let [g, s] = oQ.useState(X), c = oQ.useCallback((w0) => {
            s(w0)
        }, [s]), [v, d] = oQ.useState("prompt"), [e, QA] = oQ.useState(1), [TA, wA] = oQ.useState(!1), {
            addNotification: zA
        } = l8(), SA = Ke2(J, j.clients), [_A, YA] = oQ.useState(void 0), [RA, EA] = oQ.useState(null), [xA, DA] = oQ.useState(null), [mA, AA] = oQ.useState(!1);
        D99(), z99(), K99({
            ideSelection: _A,
            mcpClients: SA,
            ideInstallationStatus: xA
        }), M29({
            mcpClients: SA
        }), d29(), o29(), wV1(), J99(S), I99(S), ue2(), BA9(), XA9(), _29();
        let {
            recommendation: WA,
            handleResponse: qA
        } = h29(), $A = oQ.useMemo(() => {
            return [...u, ...G]
        }, [u, G]);
        AV1();
        let KA = dY1();
        oQ.useEffect(() => {
            Z99(N)
        }, [N]), WA9(SA, N), oQ.useEffect(() => {
            return
        }, [N, Z]);
        let CA = tK1($A, j.tools, M),
            kA = oQ.useMemo(() => {
                if (!z) return CA;
                let {
                    resolvedTools: w0
                } = Sr(z, CA, !1);
                return w0
            }, [z, CA]),
            fA = qw0(A, P.commands),
            Q1 = qw0(fA, j.commands),
            W1 = oQ.useMemo(() => $ ? [] : Q1, [$, Q1]);
        vv2(j.clients), Ue2(j.clients, YA);
        let [MA, tA] = oQ.useState("responding"), [m1, _1] = oQ.useState([]), [H0, AQ] = oQ.useState(null), [l0, XQ] = oQ.useState(!1), [k1, MQ] = oQ.useState(0), [F1, $1] = oQ.useState(void 0), a1 = oQ.useRef(0), z0 = oQ.useRef(0), m0 = oQ.useRef(null), j0 = oQ.useCallback((w0) => {
            if (XQ(w0), w0) a1.current = Date.now(), z0.current = 0, m0.current = null, MQ(0)
        }, []);
        s7(() => {
            if (!l0) return;
            if (m0.current !== null) return;
            let w0 = Date.now() - a1.current;
            MQ(w0 - z0.current)
        }, 100);
        let [FA, OA] = oQ.useState(null);
        oQ.useEffect(() => {
            if (FA?.notifications) FA.notifications.forEach((w0) => {
                zA({
                    key: "auto-updater-notification",
                    text: w0,
                    priority: "low"
                })
            })
        }, [FA, zA]);
        let [X1, O1] = oQ.useState(null), [C1, z1] = oQ.useState([]), [Y0, Z0] = oQ.useState([]), [J0, $Q] = oQ.useState(Z ?? []);
        $99();
        let [yB, QB] = oQ.useState([]), [R2, B2] = oQ.useState(""), [L0, S0] = oQ.useState("prompt"), [U0, iQ] = oQ.useState(), {
            tip: I1,
            dismissTip: cA
        } = Lt2({
            inputValue: R2,
            isAssistantResponding: l0
        }), [Y1, g1] = oQ.useState({}), [I0, UQ] = oQ.useState(0), [TB, m2] = oQ.useState(0), [tB, W4] = oQ.useState(0), [s2, Z4] = oQ.useState(null), [K8, $4] = oQ.useState(null), [T9, n6] = oQ.useState(null), [K4, f5] = oQ.useState(!1), [s8, a6] = oQ.useState(!1), [a9, f4] = oQ.useState(Cq0()), [q8, V4] = oQ.useState(b1().hasAcknowledgedCostThreshold), [v3, h4] = oQ.useState(new Set), [IG, h5] = oQ.useState("INSERT"), [v8, k8] = oQ.useState(!1), [aA, XA] = oQ.useState(!1), [GA, vA] = oQ.useState(!1), [uA, dA] = oQ.useState(!1), [N1, v1] = oQ.useState(!1), [u1, H1] = oQ.useState(null), [D1, j1] = oQ.useState(!1), a0 = oQ.useRef(!1), KQ = oQ.useRef(null), [aB] = A2(), eB = oQ.useCallback(() => {
            DA9({
                theme: aB,
                readFileState: dX.current
            }).then(async (w0) => {
                if (w0) {
                    let VQ = await w0.content({
                        theme: aB
                    });
                    N((BB) => ({
                        ...BB,
                        spinnerTip: VQ
                    })), FA9(w0)
                } else N((VQ) => ({
                    ...VQ,
                    spinnerTip: void 0
                }))
            })
        }, [N, aB]), N2 = oQ.useCallback(() => {
            j0(!1), $1(void 0), m2(0), _1([]), Z4(null), $4(null), n6(null), eB(), xxA()
        }, [j0, eB]), q6 = dt2(R2), M7 = (!X1 || X1.showSpinner === !0) && C1.length === 0 && (l0 || F1) && !L.pendingWorkerRequest, k3 = xe2(J0, l0, I0), lW = oQ.useMemo(() => ({
            ...k3,
            handleSelect: (w0) => {
                if (k3.handleSelect(w0), w0 === "bad" && Fq0("feedback_survey_bad") || w0 === "good" && Fq0("feedback_survey_good")) AH(w0 === "bad" ? "feedback_survey_bad" : "feedback_survey_good")
            }
        }), [k3]), PG = ve2(J0, l0);
        Me2({
            autoConnectIdeFlag: W,
            ideToInstallExtension: RA,
            setDynamicMcpConfig: s,
            setShowIdeOnboarding: AA,
            setIDEInstallationState: DA
        }), UA9(Y, L.fileHistory, (w0) => N((VQ) => ({
            ...VQ,
            fileHistory: w0
        })));
        let mX = oQ.useCallback(async (w0, VQ, BB) => {
            n("tengu_session_resumed", {
                entrypoint: BB
            });
            let I2 = zSA(VQ.messages),
                p2 = await KL("resume", w0);
            if (I2.push(...p2), o71(VQ), I91(VQ), VQ.fileHistorySnapshots) UKA(VQ.fileHistorySnapshots, (Y4) => {
                N((D6) => ({
                    ...D6,
                    fileHistory: Y4(D6.fileHistory)
                }))
            }), V71(VQ);
            if (ZZ(I2, VQ.projectPath ?? nQ()), N2(), AQ(null), !oE()) await $I();
            f4(w0);
            let _2 = Lg1(w0);
            if (Og1(), _EA(), gq(tN(w0)), await MR(), _2) fhA(_2);
            $Q(() => I2), O1(null), B2(""), QB([])
        }, [N2, N]),
            NJ = h0(),
            AV = oQ.useMemo(() => To(h0()), []),
            dX = oQ.useRef((() => {
                let w0 = ym(jV1);
                return w0.set(AV, {
                    content: JSON.stringify(L.todos[NJ] || []),
                    timestamp: 0,
                    offset: void 0,
                    limit: void 0
                }), w0
            })()),
            ZZ = oQ.useCallback((w0, VQ) => {
                let BB = QV1(w0, VQ, jV1);
                dX.current = i71(dX.current, BB)
            }, []);
        oQ.useEffect(() => {
            if (Z && Z.length > 0) ZZ(Z, nQ())
        }, []);
        let {
            status: xD,
            reverify: pX
        } = Tt2(), [iW, AH] = oQ.useState(null), [QH, gI] = oQ.useState(null), [QO, yD] = oQ.useState(!1), g5 = !l0 && s8;

        function b8() {
            if (QO || QH) return;
            if (K4) return "message-selector";
            if (Y0[0]) return "sandbox-permission";
            let w0 = !X1 || X1.shouldContinueAnimation;
            if (w0 && C1[0]) return "tool-permission";
            if (w0 && L.workerPermissions.queue[0]) return "worker-permission";
            if (w0 && L.workerSandboxPermissions.queue[0]) return "worker-sandbox-permission";
            if (w0 && L.elicitation.queue[0]) return "elicitation";
            if (w0 && g5) return "cost";
            if (w0 && mA) return "ide-onboarding";
            if (w0 && WA) return "lsp-recommendation";
            return
        }
        let l7 = b8();
        oQ.useEffect(() => {
            if (!l0) return;
            let w0 = l7 === "tool-permission",
                VQ = Date.now();
            if (w0 && m0.current === null) m0.current = VQ;
            else if (!w0 && m0.current !== null) z0.current += VQ - m0.current, m0.current = null
        }, [l7, l0]);

        function Uq() {
            if (l7 === "elicitation") return;
            if (N2(), l7 === "tool-permission") C1[0]?.onAbort(), z1([]);
            else if (l7 === "worker-permission") {
                let w0 = L.workerPermissions.queue[0];
                if (w0) JbA?.sendPermissionResponseViaMailbox(w0.workerName, {
                    decision: "rejected",
                    resolvedBy: "leader"
                }, w0.id, L.teamContext?.teamName), N((VQ) => ({
                    ...VQ,
                    workerPermissions: {
                        ...VQ.workerPermissions,
                        queue: VQ.workerPermissions.queue.slice(1)
                    }
                }))
            } else H0?.abort()
        }
        let QV = oQ.useCallback(async () => {
            let w0 = await YG1(R2, 0, async () => new Promise((VQ) => N((BB) => {
                return VQ(BB), BB
            })), N);
            if (!w0) return;
            B2(w0.text), S0("prompt")
        }, [N, B2, S0, R2]);
        vt2(z1, Uq, K4 || v8 || aA, v, H0?.signal, QV, IG, X1?.isLocalJSXCommand, N1), oQ.useEffect(() => {
            if (mD() >= 5 && !s8 && !q8) {
                if (n("tengu_cost_threshold_reached", {}), DrA()) a6(!0)
            }
        }, [J0, s8, q8]);
        let P_ = oQ.useCallback(async (w0) => {
            return new Promise((VQ) => {
                Z0((BB) => [...BB, {
                    hostPattern: w0,
                    resolvePromise: VQ
                }])
            })
        }, [N]);
        if (_B.isSandboxingEnabled()) _B.initialize(P_).catch((w0) => {
            process.stderr.write(`
❌ Sandbox Error: ${w0 instanceof Error ? w0.message : String(w0)}
`), c6(1, "other")
        });
        let S_ = oQ.useCallback((w0) => {
            N((VQ) => ({
                ...VQ,
                toolPermissionContext: w0
            })), setImmediate(() => {
                z1((VQ) => {
                    return VQ.forEach((BB) => {
                        BB.recheckPermission()
                    }), VQ
                })
            })
        }, [N, z1]),
            BO = gt2(z1, S_),
            XY = oQ.useCallback((w0, VQ, BB, I2, p2, _2) => {
                return {
                    abortController: BB,
                    options: {
                        commands: W1,
                        tools: kA,
                        debug: Q,
                        verbose: R,
                        mainLoopModel: _2,
                        maxThinkingTokens: p2 ?? (L.thinkingEnabled ? $d(VQ, void 0) : 0),
                        mcpClients: SA,
                        mcpResources: j.resources,
                        ideInstallationStatus: xA,
                        isNonInteractiveSession: !1,
                        dynamicMcpConfig: g,
                        theme: aB,
                        agentDefinitions: b,
                        customSystemPrompt: V,
                        appendSystemPrompt: H
                    },
                    getAppState() {
                        return new Promise((Y4) => {
                            N((D6) => {
                                return Y4(D6), {
                                    ...D6,
                                    toolPermissionContext: {
                                        ...D6.toolPermissionContext,
                                        alwaysAllowRules: {
                                            ...D6.toolPermissionContext.alwaysAllowRules,
                                            command: I2
                                        }
                                    }
                                }
                            })
                        })
                    },
                    setAppState: N,
                    messages: w0,
                    setMessages: $Q,
                    updateFileHistoryState(Y4) {
                        N((D6) => ({
                            ...D6,
                            fileHistory: Y4(D6.fileHistory)
                        }))
                    },
                    openMessageSelector: () => {
                        if (!E) f5(!0)
                    },
                    onChangeAPIKey: pX,
                    readFileState: dX.current,
                    setToolJSX: O1,
                    addNotification: zA,
                    onChangeDynamicMcpConfig: c,
                    onInstallIDEExtension: EA,
                    nestedMemoryAttachmentTriggers: new Set,
                    setResponseLength: m2,
                    setStreamMode: tA,
                    setSpinnerMessage: Z4,
                    setSpinnerColor: $4,
                    setSpinnerShimmerColor: n6,
                    setInProgressToolUseIDs: h4,
                    resume: mX
                }
            }, [W1, kA, Q, R, SA, j.resources, xA, g, aB, b, N, pX, zA, c, mX, L.thinkingEnabled, E, V, H]),
            uI = oQ.useCallback(async (w0, VQ, BB, I2, p2, _2, Y4) => {
                let D6 = VQ.filter((jZ) => jZ.type === "user" || jZ.type === "assistant").pop();
                if (I2) {
                    Om.handleQueryStart(SA);
                    let jZ = jw(SA);
                    if (jZ) fA2(jZ)
                }
                if (hYA(), D6?.type === "user" && typeof D6.message.content === "string") nmB(D6.message.content);
                if (!I2) {
                    N2(), AQ(null);
                    return
                }
                let v6 = XY(w0, VQ, BB, p2, Y4, _2);
                _G("query_context_loading_start");
                let [, o6, dI, lz] = await Promise.all([uw0(M, N), zb(kA, _2, Array.from(M.additionalWorkingDirectories.keys()), SA, M), lK(), kV()]);
                _G("query_context_loading_end");
                let u5 = MyA({
                    mainThreadAgentDefinition: z,
                    toolUseContext: v6,
                    customSystemPrompt: V,
                    defaultSystemPrompt: o6,
                    appendSystemPrompt: H
                });
                _G("query_query_start");
                for await (let jZ of agentQueryLoop({
                    messages: w0,
                    systemPrompt: u5,
                    userContext: dI,
                    systemContext: lz,
                    canUseTool: BO,
                    toolUseContext: v6,
                    querySource: SDA()
                })) m4A(jZ, (NA) => {
                    $Q((PA) => [...PA, NA])
                }, (NA) => m2((PA) => PA + NA.length), tA, _1, (NA) => {
                    $Q((PA) => PA.filter((w1) => w1 !== NA)), F50(NA.uuid)
                });
                _G("query_end"), N2(), Be2(), F?.()
            }, [SA, N2, XY, M, N, kA, V, F, H, BO, z]),
            W7 = oQ.useCallback(async (w0, VQ, BB, I2, p2, _2, Y4, D6) => {
                if (a0.current) {
                    n("tengu_concurrent_onquery_detected", {}), w0.filter((v6) => v6.type === "user").map((v6) => O4A(v6.message.content)).filter((v6) => v6 !== null).forEach((v6, o6) => {
                        if (N$({
                            value: v6,
                            mode: "prompt"
                        }, N), o6 === 0) n("tengu_concurrent_onquery_enqueued", {})
                    }), j0(!1);
                    return
                }
                a0.current = !0, KQ.current = w0;
                try {
                    if (j0(!0), $Q((o6) => [...o6, ...w0]), $1(void 0), m2(0), _1([]), Y4 && D6) {
                        let o6 = [...J0, ...w0];
                        if (!await Y4(D6, o6)) return
                    }
                    let v6 = await new Promise((o6) => {
                        $Q((dI) => {
                            return o6(dI), dI
                        })
                    });
                    await uI(v6, w0, VQ, BB, I2, p2, _2)
                } finally {
                    a0.current = !0, W4(Date.now()), N2()
                }
            }, [J0, uI, j0, N, N2]),
            BV = oQ.useCallback(async (w0) => {
                j1(!0), H1({
                    question: w0,
                    response: null
                });
                try {
                    let [VQ, BB, I2] = await Promise.all([zb(kA, S, Array.from(M.additionalWorkingDirectories.keys()), SA, M), lK(), kV()]), p2 = r9(), _2 = XY(J0, [], p2, [], void 0, S), Y4 = await ol2({
                        question: w0,
                        cacheSafeParams: {
                            systemPrompt: VQ,
                            userContext: BB,
                            systemContext: I2,
                            toolUseContext: _2,
                            forkContextMessages: J0
                        }
                    });
                    if (Y4.response) H1({
                        question: w0,
                        response: Y4.response
                    });
                    else H1(null)
                } catch {
                    H1(null)
                } finally {
                    j1(!1)
                }
            }, [kA, S, M, SA, XY, J0]),
            mI = oQ.useCallback(async (w0, VQ) => {
                H1(null);
                let BB = sW1(w0.trim());
                if (BB.isBtw && BV) {
                    if (D1 || !BB.question) return;
                    B2(""), VQ.setCursorOffset(0), VQ.clearBuffer(), await BV(BB.question);
                    return
                }
                if (I0A({
                    display: YFB(w0, L0),
                    pastedContents: Y1
                }), !l0) {
                    if (B2(""), VQ.setCursorOffset(0), S0("prompt"), g1({}), YA(void 0), UQ((I2) => I2 + 1), VQ.clearBuffer(), U0 !== void 0) B2(U0.text), VQ.setCursorOffset(U0.cursorOffset), iQ(void 0)
                }
                await rK1({
                    input: w0,
                    helpers: VQ,
                    isLoading: l0,
                    mode: L0,
                    commands: W1,
                    onInputChange: B2,
                    setPastedContents: g1,
                    setIsLoading: j0,
                    setToolJSX: O1,
                    getToolUseContext: XY,
                    messages: J0,
                    mainLoopModel: S,
                    pastedContents: Y1,
                    ideSelection: _A,
                    setUserInputOnProcessing: $1,
                    setAbortController: AQ,
                    onQuery: W7,
                    resetLoadingState: N2,
                    thinkingTokens: q6.tokens,
                    thinkingEnabled: L.thinkingEnabled,
                    setAppState: N,
                    querySource: SDA(),
                    onBeforeQuery: D,
                    onSideQuestion: BV,
                    isSideQuestionProcessing: D1
                })
            }, [l0, L0, W1, B2, S0, g1, UQ, YA, j0, O1, XY, J0, S, Y1, _A, $1, AQ, W7, N2, q6.tokens, U0, iQ, L.thinkingEnabled, N, D, BV, D1]),
            x_ = oQ.useCallback(() => {
                AH(null), mI("/issue", {
                    setCursorOffset: () => { },
                    clearBuffer: () => { },
                    resetHistory: () => { }
                })
            }, [mI]),
            wq = oQ.useCallback(() => {
                AH(null)
            }, []),
            bY = oQ.useCallback(() => {
                mI("/rate-limit-options", {
                    setCursorOffset: () => { },
                    clearBuffer: () => { },
                    resetHistory: () => { }
                })
            }, [mI]);
        async function vD() {
            pX();
            let w0 = xV();
            for (let BB of w0) dX.current.set(BB.path, {
                content: BB.content,
                timestamp: Date.now(),
                offset: void 0,
                limit: void 0
            });
            if (!B) return;
            j0(!0), m2(0), _1([]);
            let VQ = WS0();
            AQ(VQ);
            try {
                let {
                    messages: BB,
                    shouldQuery: I2,
                    allowedTools: p2
                } = await ub({
                    input: B,
                    mode: "prompt",
                    setIsLoading: j0,
                    setToolJSX: O1,
                    context: XY(J0, J0, VQ, [], void 0, S),
                    ideSelection: _A,
                    messages: J0,
                    setUserInputOnProcessing: $1,
                    querySource: SDA()
                });
                if (oG()) BB.filter(yr).forEach((_2) => {
                    $KA((Y4) => {
                        N((D6) => ({
                            ...D6,
                            fileHistory: Y4(D6.fileHistory)
                        }))
                    }, _2.uuid)
                });
                if (BB.length) {
                    for (let lz of BB) if (lz.type === "user") I0A(B);
                    if ($Q((lz) => [...lz, ...BB]), !I2) {
                        AQ(null);
                        return
                    }
                    let [_2, Y4, D6] = await Promise.all([zb(kA, S, Array.from(M.additionalWorkingDirectories.keys()), SA, M), lK(), kV()]), v6 = XY([...J0, ...BB], BB, VQ, [], void 0, S), o6 = MyA({
                        mainThreadAgentDefinition: z,
                        toolUseContext: v6,
                        customSystemPrompt: V,
                        defaultSystemPrompt: _2,
                        appendSystemPrompt: H
                    }), dI = p2 ? {
                        ...v6,
                        async getAppState() {
                            return {
                                ...L,
                                toolPermissionContext: {
                                    ...L.toolPermissionContext,
                                    alwaysAllowRules: {
                                        ...L.toolPermissionContext.alwaysAllowRules,
                                        command: p2
                                    }
                                }
                            }
                        }
                    } : v6;
                    for await (let lz of agentQueryLoop({
                        messages: [...J0, ...BB],
                        systemPrompt: o6,
                        userContext: Y4,
                        systemContext: D6,
                        canUseTool: BO,
                        toolUseContext: dI,
                        querySource: SDA()
                    })) m4A(lz, (u5) => {
                        $Q((jZ) => [...jZ, u5])
                    }, (u5) => m2((jZ) => jZ + u5.length), tA, _1, (u5) => {
                        $Q((jZ) => jZ.filter((NA) => NA !== u5)), F50(u5.uuid)
                    });
                    F?.()
                } else I0A(B);
                V4(b1().hasAcknowledgedCostThreshold || !1)
            } finally {
                N2()
            }
        }
        dlQ(), _v2(J0, J0.length === Z?.length), _t2(), oQ.useEffect(() => {
            if (L.queuedCommands.length < 1) return;
            d0((w0) => ({
                ...w0,
                promptQueueUseCount: (w0.promptQueueUseCount ?? 0) + 1
            }))
        }, [L.queuedCommands.length]);
        let qq = oQ.useCallback(() => new Promise((w0) => N((VQ) => {
            return w0(VQ), VQ
        })), [N]),
            JE = oQ.useCallback(async (w0, VQ) => {
                await rK1({
                    input: w0,
                    helpers: {
                        setCursorOffset: () => { },
                        clearBuffer: () => { },
                        resetHistory: () => { }
                    },
                    isLoading: l0,
                    mode: "prompt",
                    commands: W1,
                    onInputChange: () => { },
                    setPastedContents: () => { },
                    setIsLoading: j0,
                    setToolJSX: O1,
                    getToolUseContext: XY,
                    messages: J0,
                    mainLoopModel: S,
                    pastedContents: VQ,
                    ideSelection: _A,
                    setUserInputOnProcessing: $1,
                    setAbortController: AQ,
                    onQuery: W7,
                    resetLoadingState: N2,
                    thinkingTokens: q6.tokens,
                    thinkingEnabled: L.thinkingEnabled,
                    setAppState: N,
                    querySource: SDA(),
                    onBeforeQuery: D
                })
            }, [l0, W1, j0, O1, XY, J0, S, _A, $1, AQ, W7, N2, q6.tokens, L.thinkingEnabled, N, D]);
        Xe2({
            isLoading: l0,
            queuedCommandsLength: L.queuedCommands.length,
            lastQueryCompletionTime: tB,
            getAppState: qq,
            setAppState: N,
            executeQueuedInput: JE
        }), oQ.useEffect(() => {
            hxA.recordUserActivity(), REA()
        }, [R2, I0]);
        let XE = oQ.useRef(new Set);
        oQ.useEffect(() => {
            let w0 = new Set(J0.filter((BB) => Xm(BB)).map((BB) => BB.uuid));
            if (Array.from(w0).some((BB) => !XE.current.has(BB))) {
                if (XE.current = w0, !oE()) $I();
                f4(Cq0())
            }
        }, [J0]), oQ.useEffect(() => {
            if (l0) return;
            if (I0 === 0) return;
            if (tB === 0) return;
            let w0 = setTimeout(() => {
                if (khA() > tB) return;
                let BB = Date.now() - tB;
                if (!l0 && !X1 && l7 === void 0 && BB >= b1().messageIdleNotifThresholdMs) R9A({
                    message: "Claude is waiting for your input",
                    notificationType: "idle_prompt"
                })
            }, b1().messageIdleNotifThresholdMs);
            return () => clearTimeout(w0)
        }, [l0, X1, I0, l7, tB]), Ne2(l0, tB);
        let R7 = oQ.useCallback((w0) => {
            if (a0.current) return !1;
            let VQ = r9();
            AQ(VQ);
            let BB = f0({
                content: w0
            });
            return W7([BB], VQ, !0, [], S, void 0), !0
        }, [W7, S]);
        oQ.useEffect(() => {
            return vD(), () => {
                Om.shutdown()
            }
        }, []);
        let {
            internal_eventEmitter: cz
        } = xi(), [fY, Z9] = oQ.useState(0);
        oQ.useEffect(() => {
            let w0 = () => {
                process.stdout.write(`
Claude Code has been suspended. Run \`fg\` to bring Claude Code back.
Note: ctrl + z now suspends Claude Code, ctrl + _ undoes input.
`)
            },
                VQ = () => {
                    Z9((BB) => BB + 1)
                };
            return cz?.on("suspend", w0), cz?.on("resume", VQ), () => {
                cz?.off("suspend", w0), cz?.off("resume", VQ)
            }
        }, [cz]);
        let _7 = oQ.useMemo(() => GX(yB).filter(SkA), [yB]),
            cX = oQ.useMemo(() => {
                if (!l0) return null;
                let w0 = J0.filter((o6) => o6.type === "progress" && o6.data.type === "hook_progress" && (o6.data.hookEvent === "Stop" || o6.data.hookEvent === "SubagentStop"));
                if (w0.length === 0) return null;
                let VQ = [...new Set(w0.map((o6) => o6.toolUseID))],
                    BB = VQ[VQ.length - 1];
                if (!BB) return null;
                if (J0.some((o6) => o6.type === "system" && o6.subtype === "stop_hook_summary" && o6.toolUseID === BB)) return null;
                let p2 = w0.filter((o6) => o6.toolUseID === BB),
                    _2 = p2.length,
                    Y4 = J0.filter((o6) => {
                        if (o6.type !== "attachment") return !1;
                        let dI = o6.attachment;
                        return "hookEvent" in dI && (dI.hookEvent === "Stop" || dI.hookEvent === "SubagentStop") && "toolUseID" in dI && dI.toolUseID === BB
                    }).length,
                    D6 = p2.find((o6) => o6.data.statusMessage)?.data.statusMessage;
                if (D6) return _2 === 1 ? `${D6}…` : `${D6}… ${Y4}/${_2}`;
                let v6 = p2[0]?.data.hookEvent === "SubagentStop" ? "subagent stop" : "stop";
                return _2 === 1 ? `running ${v6} hook` : `running stop hooks… ${Y4}/${_2}`
            }, [J0, l0]);
        Ce2(v, d, QA, wA, $I);
        let IE = L.todos[NJ];
        if (xt2(IE), v === "transcript") return q2.createElement(q2.Fragment, null, q2.createElement(Ds, {
            messages: J0,
            normalizedMessageHistory: _7,
            tools: kA,
            commands: W1,
            verbose: !0,
            toolJSX: null,
            toolUseConfirmQueue: [],
            inProgressToolUseIDs: v3,
            isMessageSelectorVisible: !1,
            conversationId: a9,
            screen: v,
            agentDefinitions: b,
            screenToggleId: e,
            streamingToolUses: m1,
            showAllInTranscript: TA,
            onOpenRateLimitOptions: bY,
            sideQuestionResponse: u1,
            isLoading: l0
        }), X1 && q2.createElement(T, {
            flexDirection: "column",
            width: "100%"
        }, X1.jsx), q2.createElement(q29, null), q2.createElement(T, {
            alignItems: "center",
            alignSelf: "center",
            borderTopDimColor: !0,
            borderBottom: !1,
            borderLeft: !1,
            borderRight: !1,
            borderStyle: "single",
            marginTop: 1,
            paddingLeft: 2,
            width: "100%"
        }, q2.createElement(C, {
            dimColor: !0
        }, "Showing detailed transcript · ctrl+o to toggle")));
        return q2.createElement(pW1, {
            key: fY,
            dynamicMcpConfig: g,
            isStrictMcpConfig: K,
            mcpCliEndpoint: I
        }, q2.createElement(Ds, {
            messages: J0,
            normalizedMessageHistory: _7,
            tools: kA,
            commands: W1,
            verbose: R,
            toolJSX: X1,
            toolUseConfirmQueue: C1,
            inProgressToolUseIDs: v3,
            isMessageSelectorVisible: K4,
            conversationId: a9,
            screen: v,
            screenToggleId: e,
            streamingToolUses: m1,
            showAllInTranscript: TA,
            agentDefinitions: b,
            onOpenRateLimitOptions: bY,
            sideQuestionResponse: u1,
            isLoading: l0
        }), q2.createElement(Te2, null), !E && F1 && q2.createElement(L4A, {
            param: {
                text: F1,
                type: "text"
            },
            addMargin: !0,
            verbose: R
        }), X1 && q2.createElement(T, {
            flexDirection: "column",
            width: "100%"
        }, X1.jsx), q2.createElement(T, {
            flexDirection: "column",
            width: "100%"
        }, !1, M7 && q2.createElement(yM2, {
            mode: MA,
            spinnerTip: L.spinnerTip,
            currentResponseLength: TB,
            overrideMessage: s2,
            spinnerSuffix: cX,
            verbose: R,
            elapsedTimeMs: k1,
            todos: IE,
            overrideColor: K8,
            overrideShimmerColor: T9,
            hasActiveTools: v3.size > 0
        }), !M7 && L.showExpandedTodos && KA && KA.length > 0 && q2.createElement(T, {
            width: "100%",
            flexDirection: "column"
        }, q2.createElement(gY1, {
            tasks: KA,
            isStandalone: !0
        })), !M7 && L.showExpandedTodos && !(KA && KA.length > 0) && q2.createElement(T, {
            width: "100%",
            flexDirection: "column"
        }, q2.createElement(Kr, {
            todos: IE || [],
            isStandalone: !0
        })), l7 === "sandbox-permission" && q2.createElement(dw0, {
            key: Y0[0].hostPattern.host,
            hostPattern: Y0[0].hostPattern,
            onUserResponse: (w0) => {
                let {
                    allow: VQ,
                    persistToSettings: BB
                } = w0, I2 = Y0[0];
                if (!I2) return;
                let p2 = I2.hostPattern.host;
                if (BB) {
                    let _2 = {
                        type: "addRules",
                        rules: [{
                            toolName: VI,
                            ruleContent: `domain:${p2}`
                        }],
                        behavior: VQ ? "allow" : "deny",
                        destination: "localSettings"
                    };
                    N((Y4) => ({
                        ...Y4,
                        toolPermissionContext: WW(Y4.toolPermissionContext, _2)
                    })), $v(_2), _B.refreshConfig()
                }
                Z0((_2) => {
                    return _2.filter((Y4) => Y4.hostPattern.host === p2).forEach((Y4) => Y4.resolvePromise(VQ)), _2.filter((Y4) => Y4.hostPattern.host !== p2)
                })
            }
        }), l7 === "tool-permission" && q2.createElement(nd2, {
            key: C1[0]?.toolUseID,
            onDone: () => z1(([w0, ...VQ]) => VQ),
            onReject: QV,
            toolUseConfirm: C1[0],
            toolUseContext: XY(J0, J0, H0 ?? r9(), [], void 0, S),
            verbose: R
        }), l7 === "worker-permission" && L.workerPermissions.queue[0] && q2.createElement(EB7, {
            key: L.workerPermissions.queue[0].id,
            request: L.workerPermissions.queue[0],
            workerColor: void 0,
            onDone: () => {
                N((w0) => ({
                    ...w0,
                    workerPermissions: {
                        ...w0.workerPermissions,
                        queue: w0.workerPermissions.queue.slice(1)
                    }
                }))
            },
            onApprove: (w0) => {
                let VQ = L.workerPermissions.queue[0];
                if (VQ) JbA?.sendPermissionResponseViaMailbox(VQ.workerName, {
                    decision: "approved",
                    resolvedBy: "leader",
                    updatedInput: w0
                }, VQ.id, L.teamContext?.teamName)
            },
            onApproveForTeam: (w0) => {
                let VQ = L.workerPermissions.queue[0],
                    BB = L.teamContext?.teamName;
                if (VQ && BB) {
                    let I2 = w0.startsWith("/") ? `/${w0}/**` : `${w0}/**`,
                        p2 = {
                            type: "addRules",
                            rules: [{
                                toolName: VQ.toolName,
                                ruleContent: I2
                            }],
                            behavior: "allow",
                            destination: "session"
                        };
                    JbA?.sendPermissionResponseViaMailbox(VQ.workerName, {
                        decision: "approved",
                        resolvedBy: "leader",
                        permissionUpdates: [p2]
                    }, VQ.id, BB), zq0?.addTeamAllowedPath(BB, w0, VQ.toolName, "team-lead");
                    let _2 = zq0?.readTeamFile(BB);
                    if (_2) {
                        let Y4 = JSON.stringify({
                            type: "team_permission_update",
                            permissionUpdate: p2,
                            directoryPath: w0,
                            toolName: VQ.toolName
                        }),
                            D6 = 0;
                        for (let v6 of _2.members) {
                            if (v6.name === VQ.workerName) continue;
                            if (v6.agentId === _2.leadAgentId) continue;
                            FB7?.writeToMailbox(v6.name, {
                                from: "team-lead",
                                text: Y4,
                                timestamp: new Date().toISOString()
                            }, BB), D6++
                        }
                    }
                }
            },
            onDeny: (w0) => {
                let VQ = L.workerPermissions.queue[0];
                if (VQ) JbA?.sendPermissionResponseViaMailbox(VQ.workerName, {
                    decision: "rejected",
                    resolvedBy: "leader",
                    feedback: w0
                }, VQ.id, L.teamContext?.teamName)
            }
        }), L.pendingWorkerRequest && q2.createElement(O99, {
            toolName: L.pendingWorkerRequest.toolName,
            description: L.pendingWorkerRequest.description
        }), L.pendingSandboxRequest && q2.createElement(O99, {
            toolName: "Network Access",
            description: `Waiting for leader to approve network access to ${L.pendingSandboxRequest.host}`
        }), l7 === "worker-sandbox-permission" && q2.createElement(dw0, {
            key: L.workerSandboxPermissions.queue[0].requestId,
            hostPattern: {
                host: L.workerSandboxPermissions.queue[0].host,
                port: void 0
            },
            onUserResponse: (w0) => {
                let {
                    allow: VQ,
                    persistToSettings: BB
                } = w0, I2 = L.workerSandboxPermissions.queue[0];
                if (!I2) return;
                let p2 = I2.host;
                if (JbA?.sendSandboxPermissionResponseViaMailbox(I2.workerName, I2.requestId, p2, VQ, L.teamContext?.teamName), BB && VQ) {
                    let _2 = {
                        type: "addRules",
                        rules: [{
                            toolName: VI,
                            ruleContent: `domain:${p2}`
                        }],
                        behavior: "allow",
                        destination: "localSettings"
                    };
                    N((Y4) => ({
                        ...Y4,
                        toolPermissionContext: WW(Y4.toolPermissionContext, _2)
                    })), $v(_2), _B.refreshConfig()
                }
                N((_2) => ({
                    ..._2,
                    workerSandboxPermissions: {
                        ..._2.workerSandboxPermissions,
                        queue: _2.workerSandboxPermissions.queue.slice(1)
                    }
                }))
            }
        }), l7 === "elicitation" && q2.createElement(ed2, {
            serverName: L.elicitation.queue[0].serverName,
            request: L.elicitation.queue[0].request,
            onResponse: (w0, VQ) => {
                let BB = L.elicitation.queue[0];
                if (BB) N((I2) => ({
                    ...I2,
                    elicitation: {
                        queue: I2.elicitation.queue.slice(1)
                    }
                })), BB.respond({
                    action: w0,
                    content: VQ
                })
            },
            signal: L.elicitation.queue[0].signal
        }), l7 === "cost" && q2.createElement(Ov2, {
            onDone: () => {
                a6(!1), V4(!0), d0((w0) => ({
                    ...w0,
                    hasAcknowledgedCostThreshold: !0
                })), n("tengu_cost_threshold_acknowledged", {})
            }
        }), l7 === "ide-onboarding" && q2.createElement(qA2, {
            onDone: () => AA(!1),
            installationStatus: xA
        }), QH, l7 === "lsp-recommendation" && WA && q2.createElement(u29, {
            pluginName: WA.pluginName,
            pluginDescription: WA.pluginDescription,
            fileExtension: WA.fileExtension,
            onResponse: qA
        }), !X1?.shouldHidePromptInput && !l7 && !QO && !E && q2.createElement(q2.Fragment, null, iW && q2.createElement(w99, {
            onRun: x_,
            onCancel: wq,
            reason: q99(iW)
        }), PG.state !== "closed" ? q2.createElement(Tw0, {
            state: PG.state,
            handleSelect: PG.handleSelect,
            inputValue: R2,
            setInputValue: B2
        }) : q2.createElement(Tw0, {
            state: lW.state,
            handleSelect: lW.handleSelect,
            inputValue: R2,
            setInputValue: B2
        }), !1, q2.createElement(qt2, {
            debug: Q,
            ideSelection: _A,
            getToolUseContext: XY,
            toolPermissionContext: M,
            setToolPermissionContext: S_,
            apiKeyStatus: xD,
            commands: W1,
            agents: b.activeAgents,
            isLoading: l0,
            onExit: async () => {
                yD(!0);
                let w0 = await GV1.call(() => { });
                gI(w0)
            },
            verbose: R,
            messages: J0,
            onAutoUpdaterResult: OA,
            autoUpdaterResult: FA,
            input: R2,
            onInputChange: B2,
            mode: L0,
            onModeChange: S0,
            stashedPrompt: U0,
            setStashedPrompt: iQ,
            submitCount: I0,
            onShowMessageSelector: () => f5((w0) => !w0),
            mcpClients: SA,
            pastedContents: Y1,
            setPastedContents: g1,
            vimMode: IG,
            setVimMode: h5,
            showBashesDialog: v8,
            setShowBashesDialog: k8,
            showDiffDialog: aA,
            setShowDiffDialog: XA,
            tasksSelected: GA,
            setTasksSelected: vA,
            diffSelected: uA, setDiffSelected: dA,
            onSubmit: mI,
            isSearchingHistory: N1,
            setIsSearchingHistory: v1
        }))), l7 === "message-selector" && q2.createElement(Pv2, {
            messages: J0,
            onPreRestore: Uq,
            onRestoreCode: async (w0) => {
                await kPA((VQ) => {
                    N((BB) => ({
                        ...BB,
                        fileHistory: VQ(BB.fileHistory)
                    }))
                }, w0.uuid)
            },
            onRestoreMessage: async (w0) => {
                let VQ = J0.indexOf(w0),
                    BB = J0.slice(0, VQ);
                setImmediate(async () => {
                    if (!oE()) await $I();
                    $Q([...BB]), f4(Cq0()), N((p2) => ({
                        ...p2,
                        todos: {
                            ...p2.todos,
                            [NJ]: w0.todos ?? []
                        },
                        promptSuggestion: {
                            text: null,
                            promptId: null,
                            shownAt: 0,
                            acceptedAt: 0,
                            generationRequestId: null
                        }
                    })), dKA(w0.todos ?? [], NJ);
                    let I2 = M99(w0);
                    if (I2 !== null) {
                        let p2 = Q9(I2, "bash-input"),
                            _2 = Q9(I2, "command-name");
                        if (p2) B2(p2), S0("bash");
                        else if (_2) {
                            let Y4 = Q9(I2, "command-args") || "";
                            B2(`${_2} ${Y4}`), S0("prompt")
                        } else B2(I2), S0("prompt")
                    }
                    if (Array.isArray(w0.message.content) && w0.message.content.some((p2) => p2.type === "image")) {
                        let p2 = w0.message.content.filter((_2) => _2.type === "image");
                        if (p2.length > 0) {
                            let _2 = {};
                            p2.forEach((Y4, D6) => {
                                if (Y4.source.type === "base64") {
                                    let v6 = w0.imagePasteIds?.[D6] ?? D6 + 1;
                                    _2[v6] = {
                                        id: v6,
                                        type: "image",
                                        content: Y4.source.data,
                                        mediaType: Y4.source.media_type
                                    }
                                }
                            }), g1(_2)
                        }
                    }
                })
            },
            onClose: () => f5(!1)
        }))
    }
    var q2, oQ, Eq0 = null,
        L99 = null,
        zq0 = null,
        JbA = null,
        FB7 = null,
        EB7 = null,
        O99 = null,
        jV1 = 100;});
