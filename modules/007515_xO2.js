function xO2(A) {
    if (!aP()) return AX.trace.getActiveSpan() || B_().startSpan("dummy");
    let Q = B_(),
        G = F0(process.env.OTEL_LOG_USER_PROMPTS) ? A : "<REDACTED>";
    PO2++;
    let Z = nVA("interaction", {
            user_prompt: G,
            user_prompt_length: A.length,
            "interaction.sequence": PO2
        }),
        Y = Q.startSpan("claude_code.interaction", {
            attributes: Z
        });
    RO2(Y, A);
    let J = CL(Y);
    return vV.set(J, {
        span: Y,
        startTime: Date.now(),
        attributes: Z
    }), lVA.enterWith(Y), Y
}

