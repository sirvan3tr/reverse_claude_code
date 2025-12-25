function DzB(A, Q) {
    let B = gB("localSettings"),
        G = B?.sandbox?.excludedCommands || [],
        Z = A;
    if (Q) {
        let Y = Q.filter((J) => J.type === "addRules" && J.rules.some((X) => X.toolName === O4));
        if (Y.length > 0 && Y[0].type === "addRules") {
            let J = Y[0].rules.find((X) => X.toolName === O4);
            if (J?.ruleContent) Z = i43(J.ruleContent) || J.ruleContent
        }
    }
    if (!G.includes(Z)) nB("localSettings", {
        sandbox: {
            ...B?.sandbox,
            excludedCommands: [...G, Z]
        }
    });
    return Z
}
