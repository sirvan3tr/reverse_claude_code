async function EX5() {
    let A = UK(),
        Q = await oC({
            maxRetries: 0,
            model: A
        }),
        B = [{
            role: "user",
            content: "quota"
        }],
        G = qC(A);
    return Q.beta.messages.create({
        model: A,
        max_tokens: 1,
        messages: B,
        metadata: Ja(),
        ...G.length > 0 ? {
            betas: G
        } : {}
    }).asResponse()
}
