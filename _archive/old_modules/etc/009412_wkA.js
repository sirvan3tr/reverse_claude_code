function wkA(A) {
    if (!A) return 0;
    return A.activeAgents.filter((Q) => Q.source !== "built-in").reduce((Q, B) => {
        let G = `${B.agentType}: ${B.whenToUse}`;
        return Q + iG(G)
    }, 0)
}
