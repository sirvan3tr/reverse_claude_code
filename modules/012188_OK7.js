async function OK7({
    message: A,
    setAppState: Q,
    onEnqueued: B
}) {
    if (A.response.subtype === "success" && A.response.response?.toolUseID && typeof A.response.response.toolUseID === "string") {
        let G = A.response.response,
            {
                toolUseID: Z
            } = G;
        if (!Z) return !1;
        let Y = await U12(Z);
        if (Y) return Q((J) => ({
            ...J,
            queuedCommands: [...J.queuedCommands, {
                mode: "orphaned-permission",
                value: [],
                orphanedPermission: {
                    permissionResult: G,
                    assistantMessage: Y
                }
            }]
        })), B?.(), !0
    }
    return !1
}

