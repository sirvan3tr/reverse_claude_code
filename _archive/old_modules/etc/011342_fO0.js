var fO0 = O(() => {
    NY();
    HQ();
    aN();
    PH0();
    yHA();
    xyA();
    F8();
    N0();
    Cr();
    EB();
    WyA();
    mw();
    zd();
    IS();
    tG7 = Gi(async function(A) {
        let {
            messages: Q,
            toolUseContext: B,
            querySource: G
        } = A;
        if (G !== "repl_main_thread") return;
        if (!rG7(Q)) return;
        aj2();
        let Z = byA(B),
            {
                memoryPath: Y,
                currentMemory: J
            } = await sG7(Z),
            X = await VT2(J, Y);
        await f9A({
            promptMessages: [f0({
                content: X
            })],
            cacheSafeParams: kyA(A),
            canUseTool: eG7(Y),
            querySource: "session_memory",
            forkLabel: "session_memory",
            overrides: {
                readFileState: Z.readFileState
            }
        });
        let I = Q[Q.length - 1],
            W = I ? jo(I) : void 0,
            K = ej2();
        n("tengu_session_memory_extraction", {
            input_tokens: W?.input_tokens,
            output_tokens: W?.output_tokens,
            cache_read_input_tokens: W?.cache_read_input_tokens ?? void 0,
            cache_creation_input_tokens: W?.cache_creation_input_tokens ?? void 0,
            config_min_message_tokens_to_init: K.minimumMessageTokensToInit,
            config_min_tokens_between_update: K.minimumTokensBetweenUpdate,
            config_tool_calls_between_updates: K.toolCallsBetweenUpdates
        }), BT2(), AZ7(Q), oj2()
    })
});
