function PV1(A, {
    tools: Q,
    verbose: B,
    terminalSize: G,
    inProgressToolCallCount: Z
}) {
    if (!A.length) return n0.createElement(k0, {
        height: 1
    }, n0.createElement(C, {
        dimColor: !0
    }, LB7));
    let Y = (Z ?? 1) * qB7 + NB7,
        J = !B && G && G.rows && G.rows < Y,
        X = () => {
            let H = A.filter((E) => {
                    return E.data.message.message.content.some(($) => $.type === "tool_use")
                }).length,
                D = [...A].reverse().find((E) => E.data.message.type === "assistant"),
                F = null;
            if (D?.data.message.type === "assistant") {
                let E = D.data.message.message.usage;
                F = (E.cache_creation_input_tokens ?? 0) + (E.cache_read_input_tokens ?? 0) + E.input_tokens + E.output_tokens
            }
            return {
                toolUseCount: H,
                tokens: F
            }
        };
    if (J) {
        let {
            toolUseCount: H,
            tokens: D
        } = X();
        return n0.createElement(k0, {
            height: 1
        }, n0.createElement(C, {
            dimColor: !0
        }, "In progress… · ", n0.createElement(C, {
            bold: !0
        }, H), " tool", " ", H === 1 ? "use" : "uses", D && ` · ${L3(D)} tokens`, " ·", " ", n0.createElement(M0, {
            shortcut: "ctrl+o",
            action: "expand",
            parens: !0
        })))
    }
    let I = wB7(A, Q, !0),
        W = B ? I : I.slice(-$B7),
        K = I.length - W.length,
        V = A[0]?.data.prompt;
    return n0.createElement(k0, null, n0.createElement(T, {
        flexDirection: "column"
    }, n0.createElement(l00, null, B && V && n0.createElement(T, {
        marginBottom: 1
    }, n0.createElement(IbA, {
        prompt: V
    })), W.map((H) => {
        if (H.type === "summary") {
            let D = Dr2(H.searchCount, H.readCount, H.isActive);
            return n0.createElement(T, {
                key: H.uuid,
                height: 1,
                overflow: "hidden"
            }, n0.createElement(C, {
                dimColor: !0
            }, D))
        }
        return n0.createElement(T, {
            key: H.message.uuid,
            height: 1,
            overflow: "hidden"
        }, n0.createElement(RS, {
            message: H.message.data.message,
            messages: H.message.data.normalizedMessages,
            addMargin: !1,
            tools: Q,
            commands: [],
            verbose: B,
            erroredToolUseIDs: new Set,
            inProgressToolUseIDs: new Set,
            resolvedToolUseIDs: Oq0(A),
            progressMessagesForMessage: A,
            shouldAnimate: !1,
            shouldShowDot: !1,
            style: "condensed",
            isTranscriptMode: !1,
            isStatic: !0
        }))
    })), K > 0 && n0.createElement(C, {
        dimColor: !0
    }, "+", K, " more tool ", K === 1 ? "use" : "uses", " ", n0.createElement(nT, null))))
}

