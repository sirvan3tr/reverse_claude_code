async function ZfA(A, Q = {}) {
    let {
        fromDate: B,
        toDate: G
    } = Q, Z = jA(), Y = new Map, J = new Map, X = [], I = new Map, W = 0, K = {}, V = 20;
    for (let H = 0; H < A.length; H += V) {
        let D = A.slice(H, H + V),
            F = await Promise.all(D.map(async (E) => {
                try {
                    if (B) try {
                        let $ = Z.statSync(E),
                            L = td($.mtime);
                        if (wFA(L, B)) return {
                            sessionFile: E,
                            entries: null,
                            error: null,
                            skipped: !0
                        }
                    } catch {}
                    let z = await kc(E);
                    return {
                        sessionFile: E,
                        entries: z,
                        error: null,
                        skipped: !1
                    }
                } catch (z) {
                    return {
                        sessionFile: E,
                        entries: null,
                        error: z,
                        skipped: !1
                    }
                }
            }));
        for (let {
                sessionFile: E,
                entries: z,
                error: $,
                skipped: L
            }
            of F) {
            if (L) continue;
            if ($ || !z) {
                k(`Failed to read session file ${E}: ${$ instanceof Error?$.message:String($)}`);
                continue
            }
            let N = gZ7(E, ".jsonl"),
                M = [];
            for (let v of z)
                if (v.type === "user" || v.type === "assistant" || v.type === "attachment" || v.type === "system") M.push(v);
            if (M.length === 0) continue;
            let R = M.filter((v) => !v.isSidechain);
            if (R.length === 0) continue;
            let j = R[0],
                P = R[R.length - 1],
                b = new Date(j.timestamp),
                S = new Date(P.timestamp),
                u = td(b);
            if (B && wFA(u, B)) continue;
            if (G && wFA(G, u)) continue;
            let g = S.getTime() - b.getTime();
            X.push({
                sessionId: N,
                duration: g,
                messageCount: R.length,
                timestamp: j.timestamp
            }), W += R.length;
            let s = Y.get(u) || {
                date: u,
                messageCount: 0,
                sessionCount: 0,
                toolCallCount: 0
            };
            s.sessionCount++, s.messageCount += R.length, Y.set(u, s);
            let c = b.getHours();
            I.set(c, (I.get(c) || 0) + 1);
            for (let v of R)
                if (v.type === "assistant") {
                    let d = v.message?.content;
                    if (Array.isArray(d)) {
                        for (let e of d)
                            if (e.type === "tool_use") {
                                let QA = Y.get(u);
                                QA.toolCallCount++
                            }
                    }
                    if (v.message?.usage) {
                        let e = v.message.usage,
                            QA = v.message.model || "unknown";
                        if (QA === mKA) continue;
                        if (!K[QA]) K[QA] = {
                            inputTokens: 0,
                            outputTokens: 0,
                            cacheReadInputTokens: 0,
                            cacheCreationInputTokens: 0,
                            webSearchRequests: 0,
                            costUSD: 0,
                            contextWindow: 0
                        };
                        K[QA].inputTokens += e.input_tokens || 0, K[QA].outputTokens += e.output_tokens || 0, K[QA].cacheReadInputTokens += e.cache_read_input_tokens || 0, K[QA].cacheCreationInputTokens += e.cache_creation_input_tokens || 0;
                        let TA = (e.input_tokens || 0) + (e.output_tokens || 0);
                        if (TA > 0) {
                            let wA = J.get(u) || {};
                            wA[QA] = (wA[QA] || 0) + TA, J.set(u, wA)
                        }
                    }
                }
        }
    }
    return {
        dailyActivity: Array.from(Y.values()).sort((H, D) => H.date.localeCompare(D.date)),
        dailyModelTokens: Array.from(J.entries()).map(([H, D]) => ({
            date: H,
            tokensByModel: D
        })).sort((H, D) => H.date.localeCompare(D.date)),
        modelUsage: K,
        sessionStats: X,
        hourCounts: Object.fromEntries(I),
        totalMessages: W
    }
}

