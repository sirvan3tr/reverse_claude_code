function rt2(A, Q, B, G, Z, Y, J, X, I) {
    Z(!0);
    let W = typeof A === "string" ? A : A.find((D) => D.type === "text")?.text || "";
    xO2(W);
    let K = {};
    if (typeof A === "string") {
        let D = oy2(A),
            F = ry2(A);
        K = {
            is_negative: D,
            is_keep_going: F
        }, VD("user_prompt", {
            prompt_length: String(A.length),
            prompt: PY1(A)
        })
    }
    if (n("tengu_input_prompt", K), Q.length > 0) {
        let D = typeof A === "string" ? A.trim() ? [{
                type: "text",
                text: A
            }] : [] : A,
            F = f0({
                content: [...D, ...Q],
                uuid: Y,
                thinkingMetadata: J,
                todos: I,
                imagePasteIds: B.length > 0 ? B : void 0
            }),
            E = $d([F], X ?? void 0);
        return {
            messages: [F, ...G],
            shouldQuery: !0,
            maxThinkingTokens: E > 0 ? E : void 0
        }
    }
    let V = f0({
            content: A,
            uuid: Y,
            thinkingMetadata: J,
            todos: I
        }),
        H = $d([V], X ?? void 0);
    return {
        messages: [V, ...G],
        shouldQuery: !0,
        maxThinkingTokens: H > 0 ? H : void 0
    }
}
