function ms3(A, Q, B, G, Z, Y, J) {
    if (G.length === 0) return null;
    let X = G[0],
        I = G[G.length - 1];
    return {
        sessionId: A,
        leafUuid: I.uuid,
        fullPath: Q,
        fileMtime: B,
        firstPrompt: E50(G),
        customTitle: Y.get(A),
        summary: Z.get(I.uuid),
        tag: J.get(A),
        messageCount: G.length,
        created: X.timestamp,
        modified: I.timestamp,
        gitBranch: I.gitBranch,
        projectPath: X.cwd,
        isSidechain: X.isSidechain ?? !1
    }
}
