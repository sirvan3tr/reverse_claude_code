function lDA(A) {
    return HM0.flatMap((Q) => (A.alwaysDenyRules[Q] || []).map((B) => ({
        source: Q,
        ruleBehavior: "deny",
        ruleValue: gM(B)
    })))
}

