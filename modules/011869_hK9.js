function hK9(A) {
    let Q = Hm.strip().parse(A),
        B = ["permissions", "sandbox", "hooks"],
        G = [],
        Z = {
            permissions: new Set(["allow", "deny", "ask", "defaultMode", "disableBypassPermissionsMode", "additionalDirectories"]),
            sandbox: new Set(["network", "ignoreViolations", "excludedCommands", "autoAllowBashIfSandboxed", "enableWeakerNestedSandbox"]),
            hooks: new Set(["PreToolUse", "PostToolUse", "Notification", "UserPromptSubmit", "SessionStart", "SessionEnd", "Stop", "SubagentStop", "PreCompact"])
        };
    for (let Y of Object.keys(Q))
        if (B.includes(Y) && Q[Y] && typeof Q[Y] === "object") {
            let J = Q[Y],
                X = Z[Y];
            if (X) {
                for (let I of Object.keys(J))
                    if (X.has(I)) G.push(`${Y}.${I}`)
            }
        } else G.push(Y);
    return G.sort()
}

