function FM0(A, Q, B) {
    let G = new Map,
        Z = [];
    switch (B) {
        case "allow":
            Z = aDA(A);
            break;
        case "deny":
            Z = lDA(A);
            break;
        case "ask":
            Z = QH1(A);
            break
    }
    for (let Y of Z)
        if (Y.ruleValue.toolName === Q && Y.ruleValue.ruleContent !== void 0 && Y.ruleBehavior === B) G.set(Y.ruleValue.ruleContent, Y);
    return G
}
