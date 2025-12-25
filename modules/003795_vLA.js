function vLA(A) {
    let Q = A.match(/^([^(]+)\(([^)]+)\)$/);
    if (!Q) return {
        toolName: A
    };
    let B = Q[1],
        G = Q[2];
    if (!B || !G) return {
        toolName: A
    };
    return {
        toolName: B,
        ruleContent: G
    }
}

