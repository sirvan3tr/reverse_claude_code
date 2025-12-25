async function Rg2(A, Q, B, G, Z) {
    let Y = YzB(Q, A, Z),
        J = await jK({
            systemPrompt: [],
            userPrompt: Y,
            signal: B,
            options: {
                querySource: "web_fetch_apply",
                agents: [],
                isNonInteractiveSession: G,
                hasAppendSystemPrompt: !1,
                mcpTools: []
            }
        });
    if (B.aborted) throw new DX;
    let {
        content: X
    } = J.message;
    if (X.length > 0) {
        let I = X[0];
        if ("text" in I) return I.text
    }
    return "No response from model"
}
