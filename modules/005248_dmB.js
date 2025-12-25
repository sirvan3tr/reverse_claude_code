async function dmB(A, Q) {
    let B = umB(A),
        G = F0(process.env.CLAUDE_CODE_USE_VERTEX) && ofA(UK()) === "global",
        Z = F0(process.env.CLAUDE_CODE_USE_BEDROCK) && B,
        Y = F0(process.env.CLAUDE_CODE_USE_VERTEX) && B,
        J = G || Z || Y ? CM() : UqA(),
        X = await oC({
            maxRetries: 1,
            model: J
        }),
        I = lT3(A),
        W = I.length > 0 ? I : [{
            role: "user",
            content: "count"
        }],
        K = qC(J),
        H = (await X.beta.messages.create({
            model: Jg(J),
            max_tokens: B ? gmB : 1,
            messages: W,
            tools: Q.length > 0 ? Q : void 0,
            ...K.length > 0 ? {
                betas: K
            } : {},
            metadata: Ja(),
            ...Z91(),
            ...B ? {
                thinking: {
                    type: "enabled",
                    budget_tokens: c00
                }
            } : {}
        })).usage,
        D = H.input_tokens,
        F = H.cache_creation_input_tokens || 0,
        E = H.cache_read_input_tokens || 0;
    return D + F + E
}

