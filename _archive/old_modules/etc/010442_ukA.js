function ukA(A, Q) {
    let B = lDA(Q);
    return A.filter((G) => {
        return !B.some((Z) => Z.ruleValue.toolName === G.name && Z.ruleValue.ruleContent === void 0)
    })
}
