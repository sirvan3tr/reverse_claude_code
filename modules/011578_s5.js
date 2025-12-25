function s5(A) {
    if (!A.ruleContent) return A.toolName;
    let Q = HJ7(A.ruleContent);
    return `${A.toolName}(${Q})`
}

