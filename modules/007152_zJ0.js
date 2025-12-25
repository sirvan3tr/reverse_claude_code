function zJ0(A, Q, B) {
    UW(A, B, (G) => {
        if (G.status !== "running") return G;
        if (Q.lastActivity) ku(A, `[Tool: ${Q.lastActivity.toolName}] ${JSON.stringify(Q.lastActivity.input)}
`);
        return {
            ...G,
            progress: Q
        }
    })
}

