async function iT3({
    model: A,
    messages: Q,
    tools: B,
    betas: G,
    containsThinking: Z
}) {
    try {
        let Y = await hlQ(),
            J = glQ(A) ? A : await IrA(A);
        if (!J) return null;
        let X = {
                anthropic_version: "bedrock-2023-05-31",
                messages: Q.length > 0 ? Q : [{
                    role: "user",
                    content: "foo"
                }],
                max_tokens: Z ? gmB : 1,
                ...B.length > 0 ? {
                    tools: B
                } : {},
                ...G.length > 0 ? {
                    anthropic_beta: G
                } : {},
                ...Z ? {
                    thinking: {
                        type: "enabled",
                        budget_tokens: c00
                    }
                } : {}
            },
            I = {
                modelId: J,
                input: {
                    invokeModel: {
                        body: new TextEncoder().encode(JSON.stringify(X))
                    }
                }
            };
        return (await Y.send(new hmB.CountTokensCommand(I))).inputTokens ?? null
    } catch (Y) {
        return t(Y), null
    }
}
