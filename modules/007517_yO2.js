function yO2(A, Q, B) {
    if (!aP()) return AX.trace.getActiveSpan() || B_().startSpan("dummy");
    let G = B_(),
        Z = lVA.getStore(),
        Y = nVA("llm_request", {
            model: A,
            "llm_request.context": Z ? "interaction" : "standalone"
        }),
        J = Z ? AX.trace.setSpan(AX.context.active(), Z) : AX.context.active(),
        X = G.startSpan("claude_code.llm_request", {
            attributes: Y
        }, J);
    if (Q?.querySource) X.setAttribute("query_source", Q.querySource);
    _O2(X, Q, B);
    let I = CL(X);
    return vV.set(I, {
        span: X,
        startTime: Date.now(),
        attributes: Y
    }), X
}

