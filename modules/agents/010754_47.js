async function _47(A) {
    if (!A) return null;
    let Q = wkA(A);
    if (Q <= M4A) return null;
    let B = A.activeAgents.filter((Z) => Z.source !== "built-in").map((Z) => {
            let Y = `${Z.agentType}: ${Z.whenToUse}`;
            return {
                name: Z.agentType,
                tokens: iG(Y)
            }
        }).sort((Z, Y) => Y.tokens - Z.tokens),
        G = B.slice(0, 5).map((Z) => `${Z.name}: ~${Z.tokens.toLocaleString()} tokens`);
    if (B.length > 5) G.push(`(${B.length-5} more custom agents)`);
    return {
        type: "agent_descriptions",
        severity: "warning",
        message: `Large agent descriptions (~${Q.toLocaleString()} tokens > ${M4A.toLocaleString()})`,
        details: G,
        currentValue: Q,
        threshold: M4A
    }
}
