function bfA(A, Q, B, G) {
    let Z = {
        type: "permissionPromptTool",
        permissionPromptToolName: Q.name,
        toolResult: A
    };
    if (A.behavior === "allow") {
        let Y = A.updatedPermissions;
        if (Y) G.setAppState((J) => ({
            ...J,
            toolPermissionContext: li(J.toolPermissionContext, Y)
        })), wLA(Y);
        return {
            ...A,
            decisionReason: Z
        }
    } else if (A.behavior === "deny" && A.interrupt) G.abortController.abort();
    return {
        ...A,
        decisionReason: Z
    }
}
