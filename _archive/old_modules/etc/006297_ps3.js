async function ps3(A) {
    let {
        messages: Q,
        summaries: B,
        customTitles: G,
        tags: Z,
        fileHistorySnapshots: Y
    } = await Jm(A);
    if (Q.size === 0) return null;
    let J = N12(Q);
    if (!J) return null;
    let X = J[0],
        I = J[J.length - 1],
        W = X.sessionId;
    return {
        date: I.timestamp,
        messages: n81(J),
        fullPath: A,
        value: 0,
        created: new Date(X.timestamp),
        modified: new Date(I.timestamp),
        firstPrompt: E50(J),
        messageCount: J.length,
        isSidechain: X.isSidechain ?? !1,
        sessionId: W,
        leafUuid: I.uuid,
        summary: B.get(I.uuid),
        customTitle: G.get(W),
        tag: Z.get(W),
        gitBranch: I.gitBranch,
        projectPath: X.cwd,
        fileHistorySnapshots: _TA(Y, J)
    }
}
