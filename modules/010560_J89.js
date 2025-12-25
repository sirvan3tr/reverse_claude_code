async function J89(A, Q, B, G, Z = []) {
    let Y = [A, Q].filter(Boolean).join(`
`),
        {
            isImage: J
        } = ig(zbA(A));
    if (J) return {
        shouldSummarize: !1,
        reason: "image_data"
    };
    if (Y.length < V97) return {
        shouldSummarize: !1,
        reason: "below_threshold"
    };
    try {
        let X = C97(Z),
            I = G89(),
            W = Z89(B, X, Y),
            K = Date.now(),
            V = await jK({
                systemPrompt: [I],
                userPrompt: W,
                enablePromptCaching: !0,
                options: {
                    querySource: "bash_output_summarization",
                    hasAppendSystemPrompt: !1,
                    isNonInteractiveSession: !1,
                    agents: [],
                    mcpTools: []
                },
                signal: G.signal
            }),
            H = Date.now() - K,
            D = V.message.content.filter((L) => L.type === "text").map((L) => L.text).join(""),
            F = Q9(D, "should_summarize"),
            E = Q9(D, "reason"),
            z = Q9(D, "summary")?.trim() || "";
        if (!F) return {
            shouldSummarize: !1,
            reason: "parse_error",
            queryDurationMs: H
        };
        if (F === "true" && z) {
            let L = z97(A, Q, B);
            return {
                shouldSummarize: !0,
                summary: $97(z, L),
                rawOutputPath: L,
                queryDurationMs: H,
                ...E ? {
                    modelReason: E
                } : {}
            }
        }
        return {
            shouldSummarize: !1,
            reason: "model_decided_user_needs_full_output",
            queryDurationMs: H,
            ...E ? {
                modelReason: E
            } : {}
        }
    } catch (X) {
        return t(X instanceof Error ? X : Error(String(X))), {
            shouldSummarize: !1,
            reason: "summarization_error"
        }
    }
}

