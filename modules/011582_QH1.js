function QH1(A) {
    return HM0.flatMap((Q) => (A.alwaysAskRules[Q] || []).map((B) => ({
        source: Q,
        ruleBehavior: "ask",
        ruleValue: gM(B)
    })))
}

