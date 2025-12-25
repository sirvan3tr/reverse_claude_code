async function St2(A, Q) {
    if (Q) return !0;
    try {
        let B = UK(),
            G = qC(B);
        return await ay2(d71(() => oC({
            apiKey: A,
            maxRetries: 3,
            model: B
        }), async (Z) => {
            let Y = [{
                role: "user",
                content: "test"
            }];
            return await Z.beta.messages.create({
                model: B,
                max_tokens: 1,
                messages: Y,
                temperature: 1,
                ...G.length > 0 ? {
                    betas: G
                } : {},
                metadata: Ja(),
                ...Z91()
            }), !0
        }, {
            maxRetries: 2,
            model: B
        }))
    } catch (B) {
        let G = B;
        if (B instanceof _o) G = B.originalError;
        if (t(G), G instanceof Error && G.message.includes('{"type":"error","error":{"type":"authentication_error","message":"invalid x-api-key"}}')) return !1;
        throw G
    }
}

