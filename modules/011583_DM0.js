function DM0(A, Q) {
    if (Q.ruleValue.ruleContent !== void 0) return !1;
    if (Q.ruleValue.toolName === A.name) return !0;
    let B = jF(Q.ruleValue.toolName),
        G = jF(A.name);
    return B !== null && G !== null && (B.toolName === void 0 || B.toolName === "*") && B.serverName === G.serverName
}

