function mk2(A) {
    switch (A.type) {
        case "rule":
            return `${V1.bold(s5(A.rule.ruleValue))} rule from ${wA1(A.rule.source)}`;
        case "mode":
            return `${fg(A.mode)} mode`;
        case "sandboxOverride":
            return "Requires permission to bypass sandbox";
        case "workingDir":
            return A.reason;
        case "other":
            return A.reason;
        case "permissionPromptTool":
            return `${V1.bold(A.permissionPromptToolName)} permission prompt tool`;
        case "hook":
            return A.reason ? `${V1.bold(A.hookName)} hook: ${A.reason}` : `${V1.bold(A.hookName)} hook`;
        case "asyncAgent":
            return A.reason;
        case "classifier":
            return `${V1.bold(A.classifier)} classifier: ${A.reason}`
    }
}

