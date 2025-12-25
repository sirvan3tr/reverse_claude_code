async function Jm(A) {
    let Q = new Map,
        B = new Map,
        G = new Map,
        Z = new Map,
        Y = new Map;
    try {
        let J = await kc(A);
        for (let X of J)
            if (X.type === "user" || X.type === "assistant" || X.type === "attachment" || X.type === "system") Q.set(X.uuid, X);
            else if (X.type === "summary" && X.leafUuid) B.set(X.leafUuid, X.summary);
        else if (X.type === "custom-title" && X.sessionId) G.set(X.sessionId, X.customTitle);
        else if (X.type === "tag" && X.sessionId) Z.set(X.sessionId, X.tag);
        else if (X.type === "file-history-snapshot") Y.set(X.messageId, X)
    } catch {}
    return {
        messages: Q,
        summaries: B,
        customTitles: G,
        tags: Z,
        fileHistorySnapshots: Y
    }
}
