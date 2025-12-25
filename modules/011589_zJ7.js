async function zJ7(A, Q, B, G) {
    if (B.abortController.signal.aborted) throw new DX;
    let Z = await B.getAppState(),
        Y = RE0(Z.toolPermissionContext, A);
    if (Y) return {
        behavior: "deny",
        decisionReason: {
            type: "rule",
            rule: Y
        },
        message: `Permission to use ${A.name} has been denied.`
    };
    let J = _E0(Z.toolPermissionContext, A);
    if (J) {
        if (!(A.name === O4 && _B.isSandboxingEnabled() && _B.isAutoAllowBashIfSandboxedEnabled())) return {
            behavior: "ask",
            decisionReason: {
                type: "rule",
                rule: J
            },
            message: iK(A.name)
        }
    }
    let X = {
        behavior: "passthrough",
        message: iK(A.name)
    };
    try {
        let V = A.inputSchema.parse(Q);
        X = await A.checkPermissions(V, B)
    } catch (V) {
        t(V)
    }
    if (X?.behavior === "deny") return X;
    if (A.requiresUserInteraction?.() && X?.behavior === "ask") return X;
    if (Z = await B.getAppState(), Z.toolPermissionContext.mode === "bypassPermissions" || Z.toolPermissionContext.mode === "plan" && Z.toolPermissionContext.isBypassPermissionsModeAvailable) return {
        behavior: "allow",
        updatedInput: Q,
        decisionReason: {
            type: "mode",
            mode: Z.toolPermissionContext.mode
        }
    };
    let W = ME0(Z.toolPermissionContext, A);
    if (W) return {
        behavior: "allow",
        updatedInput: Q,
        decisionReason: {
            type: "rule",
            rule: W
        }
    };
    let K = X.behavior === "passthrough" ? {
        ...X,
        behavior: "ask",
        message: iK(A.name, X.decisionReason)
    } : X;
    if (K.behavior === "ask" && K.suggestions) k(`Permission suggestions for ${A.name}: ${JSON.stringify(K.suggestions,null,2)}`);
    return K
}
