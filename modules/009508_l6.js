var l6, fd, TkA = 10,
    j17 = ({
        messages: A,
        normalizedMessageHistory: Q,
        tools: B,
        commands: G,
        verbose: Z,
        toolJSX: Y,
        toolUseConfirmQueue: J,
        inProgressToolUseIDs: X,
        isMessageSelectorVisible: I,
        conversationId: W,
        screen: K,
        screenToggleId: V,
        streamingToolUses: H,
        showAllInTranscript: D = !1,
        agentDefinitions: F,
        onOpenRateLimitOptions: E,
        sideQuestionResponse: z,
        hideLogo: $ = !1,
        isLoading: L
    }) => {
        let {
            columns: N
        } = KB(), M = fd.useContext(nU), R = fd.useMemo(() => [...Q, ...GX(A).filter(SkA)], [A, Q]), j = fd.useMemo(() => new Set(Object.keys(fK1(R))), [R]), P = fd.useMemo(() => Ts2(R), [R]), b = fd.useMemo(() => H.filter((v) => {
            if (X.has(v.contentBlock.id)) return !1;
            if (R.some((d) => d.type === "assistant" && d.message.content[0].type === "tool_use" && d.message.content[0].id === v.contentBlock.id)) return !1;
            return !0
        }), [H, X, R]), S = fd.useMemo(() => b.flatMap((v) => GX([TF({
            content: [v.contentBlock]
        })])), [b]), u = fd.useMemo(() => {
            let v = K === "transcript",
                d = v && !D,
                e = Z ? R : QS(R),
                QA = eU0(e.filter((SA) => SA.type !== "progress").filter((SA) => Aw0(SA, v)), S),
                TA = d ? QA.slice(-TkA) : QA,
                wA = d && QA.length > TkA,
                zA = {
                    type: "static",
                    jsx: l6.createElement(T, {
                        flexDirection: "column",
                        gap: 1,
                        key: `logo-${W}-${V}`
                    }, l6.createElement(qs2, {
                        isBeforeFirstMessage: !1
                    }), l6.createElement(Sr2, {
                        agentDefinitions: F
                    }))
                };
            return [...$ ? [] : [zA], ...wA ? [{
                type: "static",
                jsx: l6.createElement($8, {
                    key: `truncation-indicator-${W}-${V}`,
                    dividerChar: "─",
                    title: `Ctrl+E to show ${V1.bold(R.length-TkA)} previous messages`,
                    width: N
                })
            }] : [], ...v && D && R.length > TkA ? [{
                type: "static",
                jsx: l6.createElement($8, {
                    key: `hide-indicator-${W}-${V}`,
                    dividerChar: "─",
                    title: `Ctrl+E to hide ${V1.bold(R.length-TkA)} previous messages`,
                    width: N
                })
            }] : [], ...(() => {
                let {
                    messages: SA
                } = Lr2(TA, B, Z), _A = Hr2(SA, Z, B), YA = Ms2(R, TA), RA = new Set(H.map((DA) => DA.contentBlock.id)), EA = (!Y || !!Y.shouldContinueAnimation) && !J.length && !I, xA = _A.length - 1;
                return _A.map((DA, mA) => {
                    let AA = DA.type === "grouped_tool_use",
                        WA = DA.type === "collapsed_read_search",
                        qA = WA && mA === xA && L,
                        $A = mA > 0 ? _A[mA - 1] : null,
                        KA = DA.type === "user" && $A?.type === "user",
                        CA = AA ? DA.displayMessage : WA ? Vr2(DA) : DA,
                        kA = AA || WA ? [] : _s2(DA, YA),
                        fA = AA || WA ? new Set : Rs2(DA, YA),
                        Q1 = T17(DA, RA, j, X, fA, K, YA) ? "static" : "transient",
                        W1 = !1;
                    if (EA)
                        if (AA) W1 = DA.messages.some((MA) => {
                            let tA = MA.message.content[0];
                            return tA?.type === "tool_use" && X.has(tA.id)
                        });
                        else if (WA) W1 = Kr2(DA, X);
                    else {
                        let MA = xkA(DA);
                        W1 = !MA || X.has(MA)
                    }
                    return {
                        type: Q1,
                        jsx: l6.createElement(T, {
                            key: `${DA.uuid}-${W}-${V}`,
                            width: N,
                            flexDirection: "row",
                            flexWrap: "nowrap",
                            alignItems: "flex-start",
                            justifyContent: "space-between",
                            gap: 1
                        }, l6.createElement(RS, {
                            message: DA,
                            messages: R,
                            addMargin: !0,
                            tools: B,
                            commands: G,
                            verbose: Z,
                            erroredToolUseIDs: P,
                            inProgressToolUseIDs: X,
                            progressMessagesForMessage: kA,
                            shouldAnimate: W1,
                            shouldShowDot: !0,
                            resolvedToolUseIDs: j,
                            isTranscriptMode: v,
                            isStatic: Q1 === "static",
                            onOpenRateLimitOptions: E,
                            isActiveCollapsedGroup: qA,
                            isUserContinuation: KA
                        }), l6.createElement(kr2, {
                            message: CA,
                            isTranscriptMode: v
                        }), l6.createElement(fr2, {
                            message: CA,
                            isTranscriptMode: v
                        }))
                    }
                })
            })()]
        }, [$, K, D, Z, R, S, W, V, F, N, H, j, B, G, P, X, Y, J.length, I, E, L]), g = X.size > 0;
        if (M) return l6.createElement(l6.Fragment, null, u.map((v) => v.jsx), z && l6.createElement(tU0, {
            question: z.question,
            response: z.response
        }), g ? l6.createElement(UkA, {
            state: "indeterminate"
        }) : l6.createElement(UkA, {
            state: "completed"
        }));
        let s = u.filter((v) => v.type === "static"),
            c = u.filter((v) => v.type === "transient");
        return l6.createElement(l6.Fragment, null, l6.createElement(Si, {
            key: `static-messages-${W}-${V}`,
            items: s
        }, (v) => v.jsx), c.map((v) => v.jsx), z && l6.createElement(tU0, {
            question: z.question,
            response: z.response
        }), g ? l6.createElement(UkA, {
            state: "indeterminate"
        }) : l6.createElement(UkA, {
            state: "completed"
        }))
    },
    Ds;
