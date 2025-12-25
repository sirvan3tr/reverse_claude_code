function im5(A) {
    return [{
        type: "addRules",
        rules: [{
            toolName: M9.name,
            ruleContent: `${A}:*`
        }],
        behavior: "allow",
        destination: "localSettings"
    }]
}

