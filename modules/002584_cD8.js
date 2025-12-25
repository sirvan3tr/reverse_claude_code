function cD8() {
    let A = YiQ();
    if (A) return {
        agentId: A.agentId,
        parentSessionId: A.parentSessionId,
        agentType: A.agentType
    };
    return {
        ...{},
        ...process.env.CLAUDE_CODE_PARENT_SESSION_ID ? {
            parentSessionId: process.env.CLAUDE_CODE_PARENT_SESSION_ID
        } : {}
    }
}

