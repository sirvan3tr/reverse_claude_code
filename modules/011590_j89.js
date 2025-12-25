async function j89({
    rule: A,
    initialContext: Q,
    setToolPermissionContext: B
}) {
    if (A.source === "policySettings" || A.source === "flagSettings" || A.source === "command") throw Error("Cannot delete permission rules from read-only settings");
    let G = WW(Q, {
        type: "removeRules",
        rules: [A.ruleValue],
        behavior: A.ruleBehavior,
        destination: A.source
    });
    switch (A.source) {
        case "localSettings":
        case "userSettings":
        case "projectSettings": {
            gFB(A);
            break
        }
        case "cliArg":
        case "session":
            break
    }
    B(G)
}

