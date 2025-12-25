async function Ng5(A) {
    let Q = A.activeAgents.filter((Y) => Y.source !== "built-in"),
        B = [],
        G = 0,
        Z = await Promise.all(Q.map((Y) => RyA([{
            role: "user",
            content: [Y.agentType, Y.whenToUse].join(" ")
        }], [])));
    for (let [Y, J] of Q.entries()) {
        let X = Z[Y] || 0;
        G += X || 0, B.push({
            agentType: J.agentType,
            source: J.source,
            tokens: X || 0
        })
    }
    return {
        agentTokens: G,
        agentDetails: B
    }
}
