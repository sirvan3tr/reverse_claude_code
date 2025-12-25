async function J_A(A, Q) {
    return bmB(A, Q, async () => {
        try {
            let B = p3(),
                G = qC(B),
                Z = umB(A);
            if (x4() === "bedrock") return iT3({
                model: Jg(B),
                messages: A,
                tools: Q,
                betas: G,
                containsThinking: Z
            });
            let Y = await oC({
                    maxRetries: 1,
                    model: B
                }),
                J = x4() === "vertex" ? G.filter((I) => CIQ.has(I)) : G,
                X = await Y.beta.messages.countTokens({
                    model: Jg(B),
                    messages: A.length > 0 ? A : [{
                        role: "user",
                        content: "foo"
                    }],
                    tools: Q,
                    ...J.length > 0 ? {
                        betas: J
                    } : {},
                    ...Z ? {
                        thinking: {
                            type: "enabled",
                            budget_tokens: c00
                        }
                    } : {}
                });
            if (typeof X.input_tokens !== "number") return null;
            return X.input_tokens
        } catch (B) {
            return t(B), null
        }
    })
}

