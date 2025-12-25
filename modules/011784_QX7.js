async function QX7(A) {
    let Q = "";
    try {
        Q = await A.description({}, {
            isNonInteractiveSession: !1,
            toolPermissionContext: {
                mode: "default",
                additionalWorkingDirectories: new Map,
                alwaysAllowRules: {},
                alwaysDenyRules: {},
                alwaysAskRules: {},
                isBypassPermissionsModeAvailable: !1
            },
            tools: []
        })
    } catch {}
    return {
        name: A.name,
        description: Q,
        inputJSONSchema: A.inputJSONSchema,
        isMcp: A.isMcp,
        originalToolName: A.originalMcpToolName
    }
}
