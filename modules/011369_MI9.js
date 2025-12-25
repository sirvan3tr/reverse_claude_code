async function MI9(A) {
    let Q = A.trim();
    if (!Q) return {
        valid: !1,
        error: "Model name cannot be empty"
    };
    let B = Q.toLowerCase();
    if (CZA.includes(B)) return {
        valid: !0
    };
    if (OI9.has(Q)) return {
        valid: !0
    };
    try {
        let G = qC(Q);
        return await (await oC({
            model: Q,
            maxRetries: 0
        })).beta.messages.create({
            model: Jg(Q),
            max_tokens: 1,
            messages: [{
                role: "user",
                content: [{
                    type: "text",
                    text: "Hi",
                    cache_control: {
                        type: "ephemeral"
                    }
                }]
            }],
            system: [{
                type: "text",
                text: K11()
            }],
            metadata: Ja(),
            ...G.length > 0 ? {
                betas: G
            } : {}
        }), OI9.set(Q, !0), {
            valid: !0
        }
    } catch (G) {
        return $Z7(G, Q)
    }
}

