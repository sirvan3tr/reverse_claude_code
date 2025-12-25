function Qd5(A, Q) {
    if (!A) return null;
    switch (A.type) {
        case "rule":
            return {
                reasonString: `Permission rule ${V1.bold(s5(A.rule.ruleValue))} requires confirmation for this ${Q}.`, configString: A.rule.source === "policySettings" ? void 0 : "/permissions to update rules"
            };
        case "hook": {
            let B = A.reason ? `:
${A.reason}` : ".";
            return {
                reasonString: `Hook ${V1.bold(A.hookName)} requires confirmation for this ${Q}${B}`,
                configString: "/hooks to update"
            }
        }
        case "classifier":
            return {
                reasonString: `Classifier ${V1.bold(A.classifier)} requires confirmation for this ${Q}.
${A.reason}`, configString: void 0
            };
        default:
            return null
    }
}

