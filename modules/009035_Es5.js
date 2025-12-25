function Es5(A, Q, B = !1) {
    if (!Q && !B) return [];
    try {
        let G = A.map((Y) => ({
            type: "agent",
            displayText: `agent-${Y.agentType}`,
            description: `Agent: ${Fs5(Y.whenToUse)}`,
            agentType: Y.agentType,
            color: vKA(Y.agentType)
        }));
        if (!Q) return G;
        let Z = Q.toLowerCase();
        return G.filter((Y) => Y.agentType.toLowerCase().includes(Z) || Y.displayText.toLowerCase().includes(Z))
    } catch (G) {
        return t(G), []
    }
}

