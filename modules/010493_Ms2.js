function Ms2(A, Q) {
    let B = new Map,
        G = new Map;
    for (let I of Q)
        if (I.type === "assistant") {
            let W = I.message.id,
                K = B.get(W);
            if (!K) K = new Set, B.set(W, K);
            for (let V of I.message.content)
                if (V.type === "tool_use") K.add(V.id), G.set(V.id, W)
        } let Z = new Map;
    for (let [I, W] of G) Z.set(I, B.get(W));
    let Y = new Map,
        J = new Map,
        X = new Map;
    for (let I of A) {
        if (I.type === "progress") {
            let W = I.parentToolUseID,
                K = Y.get(W);
            if (K) K.push(I);
            else Y.set(W, [I]);
            if (I.data.type === "hook_progress") {
                let V = I.data.hookEvent,
                    H = J.get(W);
                if (!H) H = new Map, J.set(W, H);
                H.set(V, (H.get(V) ?? 0) + 1)
            }
        }
        if (iDA(I)) {
            let W = I.attachment.toolUseID,
                K = I.attachment.hookEvent,
                V = X.get(W);
            if (!V) V = new Map, X.set(W, V);
            V.set(K, (V.get(K) ?? 0) + 1)
        }
    }
    return {
        siblingToolUseIDs: Z,
        progressMessagesByToolUseID: Y,
        inProgressHookCounts: J,
        resolvedHookCounts: X
    }
}

