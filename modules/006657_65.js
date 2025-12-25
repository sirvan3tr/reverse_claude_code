function _65(A) {
    let Q = {
        PreToolUse: [],
        PostToolUse: [],
        PostToolUseFailure: [],
        Notification: [],
        UserPromptSubmit: [],
        SessionStart: [],
        SessionEnd: [],
        Stop: [],
        SubagentStart: [],
        SubagentStop: [],
        PreCompact: [],
        PermissionRequest: []
    };
    if (!A.hooksConfig) return Q;
    for (let [B, G] of Object.entries(A.hooksConfig)) {
        let Z = B;
        if (!Q[Z]) continue;
        for (let Y of G) {
            let J = [];
            for (let X of Y.hooks)
                if (X.type === "command") J.push(R65(X.command, A.path, X.timeout));
            if (J.length > 0) Q[Z].push({
                matcher: Y.matcher,
                hooks: J,
                pluginName: A.name
            })
        }
    }
    return Q
}

