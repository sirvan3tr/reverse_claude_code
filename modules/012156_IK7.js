function IK7(A) {
    if (!A) return;
    switch (A.type) {
        case "rule":
        case "mode":
        case "subcommandResults":
        case "permissionPromptTool":
            return;
        case "hook":
        case "asyncAgent":
        case "sandboxOverride":
        case "classifier":
        case "workingDir":
        case "other":
            return A.reason
    }
}
