function YK9({
    json: A,
    command: Q,
    hookName: B,
    toolUseID: G,
    hookEvent: Z,
    expectedHookEvent: Y,
    stdout: J,
    stderr: X,
    exitCode: I
}) {
    let W = {},
        K = A;
    if (K.continue === !1) {
        if (W.preventContinuation = !0, K.stopReason) W.stopReason = K.stopReason
    }
    if (A.decision) switch (A.decision) {
        case "approve":
            W.permissionBehavior = "allow";
            break;
        case "block":
            W.permissionBehavior = "deny", W.blockingError = {
                blockingError: A.reason || "Blocked by hook",
                command: Q
            };
            break;
        default:
            throw Error(`Unknown hook decision type: ${A.decision}. Valid types are: approve, block`)
    }
    if (A.systemMessage) W.systemMessage = A.systemMessage;
    if (A.hookSpecificOutput?.hookEventName === "PreToolUse" && A.hookSpecificOutput.permissionDecision) switch (A.hookSpecificOutput.permissionDecision) {
        case "allow":
            W.permissionBehavior = "allow";
            break;
        case "deny":
            W.permissionBehavior = "deny", W.blockingError = {
                blockingError: A.reason || "Blocked by hook",
                command: Q
            };
            break;
        case "ask":
            W.permissionBehavior = "ask";
            break;
        default:
            throw Error(`Unknown hook permissionDecision type: ${A.hookSpecificOutput.permissionDecision}. Valid types are: allow, deny, ask`)
    }
    if (W.permissionBehavior !== void 0 && A.reason !== void 0) W.hookPermissionDecisionReason = A.reason;
    if (A.hookSpecificOutput) {
        if (Y && A.hookSpecificOutput.hookEventName !== Y) throw Error(`Hook returned incorrect event name: expected '${Y}' but got '${A.hookSpecificOutput.hookEventName}'. Full stdout: ${JSON.stringify(A,null,2)}`);
        switch (A.hookSpecificOutput.hookEventName) {
            case "PreToolUse":
                if (A.hookSpecificOutput.permissionDecision) switch (A.hookSpecificOutput.permissionDecision) {
                    case "allow":
                        W.permissionBehavior = "allow";
                        break;
                    case "deny":
                        W.permissionBehavior = "deny", W.blockingError = {
                            blockingError: A.hookSpecificOutput.permissionDecisionReason || A.reason || "Blocked by hook",
                            command: Q
                        };
                        break;
                    case "ask":
                        W.permissionBehavior = "ask";
                        break
                }
                if (W.hookPermissionDecisionReason = A.hookSpecificOutput.permissionDecisionReason, A.hookSpecificOutput.updatedInput) W.updatedInput = A.hookSpecificOutput.updatedInput;
                break;
            case "UserPromptSubmit":
                W.additionalContext = A.hookSpecificOutput.additionalContext;
                break;
            case "SessionStart":
                W.additionalContext = A.hookSpecificOutput.additionalContext;
                break;
            case "SubagentStart":
                W.additionalContext = A.hookSpecificOutput.additionalContext;
                break;
            case "PostToolUse":
                if (W.additionalContext = A.hookSpecificOutput.additionalContext, A.hookSpecificOutput.updatedMCPToolOutput) W.updatedMCPToolOutput = A.hookSpecificOutput.updatedMCPToolOutput;
                break;
            case "PostToolUseFailure":
                W.additionalContext = A.hookSpecificOutput.additionalContext;
                break;
            case "PermissionRequest":
                if (A.hookSpecificOutput.decision) {
                    if (W.permissionRequestResult = A.hookSpecificOutput.decision, W.permissionBehavior = A.hookSpecificOutput.decision.behavior === "allow" ? "allow" : "deny", A.hookSpecificOutput.decision.behavior === "allow" && A.hookSpecificOutput.decision.updatedInput) W.updatedInput = A.hookSpecificOutput.decision.updatedInput
                }
                break
        }
    }
    return {
        ...W,
        message: W.blockingError ? Q4({
            type: "hook_blocking_error",
            hookName: B,
            toolUseID: G,
            hookEvent: Z,
            blockingError: W.blockingError
        }) : Q4({
            type: "hook_success",
            hookName: B,
            toolUseID: G,
            hookEvent: Z,
            content: "Success",
            stdout: J,
            stderr: X,
            exitCode: I
        })
    }
}
