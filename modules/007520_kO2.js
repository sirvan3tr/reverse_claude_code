function kO2() {
    if (!aP()) return AX.trace.getActiveSpan() || B_().startSpan("dummy");
    let A = B_(),
        Q = iVA.getStore(),
        B = nVA("tool.blocked_on_user"),
        G = Q ? AX.trace.setSpan(AX.context.active(), Q) : AX.context.active(),
        Z = A.startSpan("claude_code.tool.blocked_on_user", {
            attributes: B
        }, G),
        Y = CL(Z);
    return vV.set(Y, {
        span: Z,
        startTime: Date.now(),
        attributes: B
    }), Z
}

