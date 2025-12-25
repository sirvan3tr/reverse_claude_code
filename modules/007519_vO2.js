function vO2(A, Q) {
    if (!aP()) return AX.trace.getActiveSpan() || B_().startSpan("dummy");
    let B = B_(),
        G = lVA.getStore(),
        Z = nVA("tool", {
            tool_name: A,
            ...Q
        }),
        Y = G ? AX.trace.setSpan(AX.context.active(), G) : AX.context.active(),
        J = B.startSpan("claude_code.tool", {
            attributes: Z
        }, Y),
        X = CL(J);
    return vV.set(X, {
        span: J,
        startTime: Date.now(),
        attributes: Z
    }), iVA.enterWith(J), J
}

