function iK(A, Q) {
    if (Q) switch (Q.type) {
        case "hook":
            return Q.reason ? `Hook '${Q.hookName}' blocked this action: ${Q.reason}` : `Hook '${Q.hookName}' requires approval for this ${A} command`;
        case "rule": {
            let G = s5(Q.rule.ruleValue),
                Z = BN0(Q.rule.source);
            return `Permission rule '${G}' from ${Z} requires approval for this ${A} command`
        }
        case "subcommandResults": {
            let G = [];
            for (let [Z, Y] of Q.reasons)
                if (Y.behavior === "ask" || Y.behavior === "passthrough")
                    if (A === "Bash") {
                        let {
                            commandWithoutRedirections: J,
                            redirections: X
                        } = FS(Z), I = X.length > 0 ? J : Z;
                        G.push(I)
                    } else G.push(Z);
            if (G.length > 0) return `This ${A} command contains multiple operations. The following part${G.length>1?"s":""} require${G.length>1?"":"s"} approval: ${G.join(", ")}`;
            return `This ${A} command contains multiple operations that require approval`
        }
        case "permissionPromptTool":
            return `Tool '${Q.permissionPromptToolName}' requires approval for this ${A} command`;
        case "sandboxOverride":
            return "Run outside of the sandbox";
        case "classifier":
            return `Classifier '${Q.classifier}' requires approval for this ${A} command: ${Q.reason}`;
        case "workingDir":
            return Q.reason;
        case "other":
            return Q.reason;
        case "mode":
            return `Current permission mode (${fg(Q.mode)}) requires approval for this ${A} command`;
        case "asyncAgent":
            return Q.reason
    }
    return `Claude requested permissions to use ${A}, but you haven't granted it yet.`
}

