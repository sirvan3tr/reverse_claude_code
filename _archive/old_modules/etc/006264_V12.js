function V12(A, Q = 0, B, G, Z, Y) {
    let J = A[A.length - 1],
        X = A[0],
        I = E50(A),
        W = new Date(X.timestamp),
        K = new Date(J.timestamp);
    return {
        date: J.timestamp,
        messages: n81(A),
        fullPath: "n/a",
        value: Q,
        created: W,
        modified: K,
        firstPrompt: I,
        messageCount: fs3(A),
        isSidechain: X.isSidechain,
        ...{},
        leafUuid: J.uuid,
        summary: B,
        customTitle: G,
        tag: Y,
        fileHistorySnapshots: Z,
        gitBranch: J.gitBranch,
        projectPath: X.cwd
    }
}
