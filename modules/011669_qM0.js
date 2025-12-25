function qM0(A, Q, B) {
    try {
        let Z = OJ7(A)?.[Q] ?? [],
            Y = void 0;
        switch (B.hook_event_name) {
            case "PreToolUse":
            case "PostToolUse":
            case "PostToolUseFailure":
            case "PermissionRequest":
                Y = B.tool_name;
                break;
            case "SessionStart":
                Y = B.source;
                break;
            case "PreCompact":
                Y = B.trigger;
                break;
            case "Notification":
                Y = B.notification_type;
                break;
            case "SessionEnd":
                Y = B.reason;
                break;
            case "SubagentStart":
                Y = B.agent_type;
                break;
            default:
                break
        }
        k(`Getting matching hook commands for ${Q} with query: ${Y}`), k(`Found ${Z.length} hook matchers in settings`);
        let J;
        if (!Y) J = Z.flatMap((D) => D.hooks);
        else J = Z.filter((D) => !D.matcher || LJ7(Y, D.matcher)).flatMap((D) => D.hooks);
        let X = Array.from(new Map(J.filter((D) => D.type === "command").map((D) => [D.command, D])).values()),
            I = Array.from(new Map(J.filter((D) => D.type === "prompt").map((D) => [D.prompt, D])).values()),
            W = Array.from(new Map(J.filter((D) => D.type === "agent").map((D) => [D.prompt([]), D])).values()),
            K = J.filter((D) => D.type === "callback"),
            V = J.filter((D) => D.type === "function"),
            H = [...X, ...I, ...W, ...K, ...V];
        return k(`Matched ${H.length} unique hooks for query "${Y||"no match query"}" (${J.length} before deduplication)`), H
    } catch {
        return []
    }
}

