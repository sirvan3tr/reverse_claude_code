function bO2() {
    if (!aP()) return AX.trace.getActiveSpan() || B_().startSpan("dummy");
    let A = B_(),
        Q = iVA.getStore(),
        B = nVA("tool.execution"),
        G = Q ? AX.trace.setSpan(AX.context.active(), Q) : AX.context.active(),
        Z = A.startSpan("claude_code.tool.execution", {
            attributes: B
        }, G),
        Y = CL(Z);
    return vV.set(Y, {
        span: Z,
        startTime: Date.now(),
        attributes: B
    }), Z
}

