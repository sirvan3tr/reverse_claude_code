var HM0, V$ = async (A, Q, B, G, Z) => {
    let Y = await zJ7(A, Q, B, G);
    if (Y.behavior === "ask") {
        let J = await B.getAppState();
        if (J.toolPermissionContext.mode === "dontAsk") return {
            behavior: "deny",
            decisionReason: {
                type: "mode",
                mode: "dontAsk"
            },
            message: `Permission to use ${A.name} has been auto-denied in dontAsk mode.`
        };
        if (J.toolPermissionContext.shouldAvoidPermissionPrompts) return {
            behavior: "deny",
            decisionReason: {
                type: "asyncAgent",
                reason: "Permission prompts are not available in this context"
            },
            message: `Permission to use ${A.name} has been auto-denied (prompts unavailable).`
        }
    }
    return Y
};
