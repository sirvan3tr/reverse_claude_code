async function J07(A) {
    let {
        input: Q,
        mode: B,
        messages: G,
        mainLoopModel: Z,
        pastedContents: Y,
        ideSelection: J,
        thinkingTokens: X,
        thinkingEnabled: I,
        querySource: W,
        isLoading: K,
        setIsLoading: V,
        setToolJSX: H,
        getToolUseContext: D,
        setUserInputOnProcessing: F,
        setAbortController: E,
        onQuery: z,
        setAppState: $,
        onBeforeQuery: L,
        resetHistory: N
    } = A, M = !K, R = r9();
    if (M) E(R);
    try {
        let j = X07(B, X, Q, I);
        _G("query_process_user_input_start");
        let {
            messages: P,
            shouldQuery: b,
            allowedTools: S,
            maxThinkingTokens: u,
            model: g
        } = await ub({
            input: Q,
            mode: B,
            setIsLoading: V,
            setToolJSX: H,
            context: D(G, [], R, [], void 0, Z),
            pastedContents: Y,
            ideSelection: J,
            messages: G,
            setUserInputOnProcessing: F,
            isAlreadyProcessing: K,
            thinkingMetadata: j,
            querySource: W
        });
        if (_G("query_process_user_input_end"), oG()) _G("query_file_history_snapshot_start"), P.filter(yr).forEach((s) => {
            $KA((c) => {
                $((v) => ({
                    ...v,
                    fileHistory: c(v.fileHistory)
                }))
            }, s.uuid)
        }), _G("query_file_history_snapshot_end");
        if (H(null), P.length) N(), await z(P, R, b, S ?? [], g ?? Z, u, B === "prompt" ? L : void 0, Q);
        else if (N(), !K) E(null)
    } finally {
        V(!1)
    }
}

