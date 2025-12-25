function aDA(A) {
    return HM0.flatMap((Q) => (A.alwaysAllowRules[Q] || []).map((B) => ({
        source: Q,
        ruleBehavior: "allow",
        ruleValue: gM(B)
    })))
}

