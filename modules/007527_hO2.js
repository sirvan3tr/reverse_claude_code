function hO2(A, Q, B, G) {
    if (!HD()) return AX.trace.getActiveSpan() || B_().startSpan("dummy");
    let Z = B_(),
        Y = iVA.getStore() || lVA.getStore(),
        J = nVA("hook", {
            hook_event: A,
            hook_name: Q,
            num_hooks: B,
            hook_definitions: G
        }),
        X = Y ? AX.trace.setSpan(AX.context.active(), Y) : AX.context.active(),
        I = Z.startSpan("claude_code.hook", {
            attributes: J
        }, X),
        W = CL(I);
    return vV.set(W, {
        span: I,
        startTime: Date.now(),
        attributes: J
    }), I
}

