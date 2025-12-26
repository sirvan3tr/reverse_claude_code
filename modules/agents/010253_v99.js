function v99(A, Q) {
    let {
        shouldAnimate: B,
        tools: G
    } = Q, Z = A.map(({
        param: V,
        isResolved: H,
        isError: D,
        progressMessages: F
    }) => {
        let E = OB7(F),
            z = MB7(F, G),
            $ = Lq0.safeParse(V.input),
            L = $.success ? wq0($.data) : "Task",
            N = $.success ? $.data.description : void 0,
            M = $.success ? qq0($.data) : void 0,
            R = $.success && "run_in_background" in $.data && $.data.run_in_background === !0;
        return {
            id: V.id,
            agentType: L,
            description: N,
            toolUseCount: E.toolUseCount,
            tokens: E.tokens,
            isResolved: H,
            isError: D,
            isAsync: R,
            color: M,
            lastToolInfo: z
        }
    }), Y = A.some((V) => !V.isResolved), J = A.some((V) => V.isError), X = !Y, I = Z.length > 0 && Z.every((V) => V.agentType === Z[0]?.agentType), W = I ? Z[0]?.agentType : null, K = Z.every((V) => V.isAsync);
    return n0.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, n0.createElement(T, {
        flexDirection: "row"
    }, n0.createElement(C4A, {
        shouldAnimate: B && Y,
        isUnresolved: Y,
        isError: J
    }), n0.createElement(C, null, X ? n0.createElement(n0.Fragment, null, n0.createElement(C, {
        bold: !0
    }, A.length), " ", W ? `${W} agents` : "agents", " ", K ? "launched" : "finished") : n0.createElement(n0.Fragment, null, "Running ", n0.createElement(C, {
        bold: !0
    }, A.length), " ", W ? `${W} agents` : "agents", "…"), " "), n0.createElement(nT, null)), Z.map((V, H) => n0.createElement(_99, {
        key: V.id,
        agentType: V.agentType,
        description: V.description,
        toolUseCount: V.toolUseCount,
        tokens: V.tokens,
        color: V.color,
        isLast: H === Z.length - 1,
        isResolved: V.isResolved,
        isError: V.isError,
        isAsync: V.isAsync,
        shouldAnimate: B,
        lastToolInfo: V.lastToolInfo,
        hideType: I
    })))
}

