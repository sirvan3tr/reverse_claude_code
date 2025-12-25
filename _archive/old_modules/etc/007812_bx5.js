function bx5(A, Q) {
    let B = dx5(A);
    if (B.length === 0) return [];
    return B.map((Z) => {
        let Y = Z.replace("agent-", ""),
            J = Q.find((X) => X.agentType === Y);
        if (!J) return n("tengu_at_mention_agent_not_found", {}), null;
        return n("tengu_at_mention_agent_success", {}), {
            type: "agent_mention",
            agentType: J.agentType
        }
    }).filter((Z) => Z !== null)
}
