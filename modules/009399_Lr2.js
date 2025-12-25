function Lr2(A, Q, B = !1) {
    if (B) return {
        messages: A
    };
    let G = new Set(Q.filter((K) => K.renderGroupedToolUse).map((K) => K.name)),
        Z = new Map;
    for (let K of A) {
        let V = hU0(K);
        if (V && G.has(V.toolName)) {
            let H = `${V.messageId}:${V.toolName}`,
                D = Z.get(H) ?? [];
            D.push(K), Z.set(H, D)
        }
    }
    let Y = new Map,
        J = new Set;
    for (let [K, V] of Z)
        if (V.length >= 2) {
            Y.set(K, V);
            for (let H of V) {
                let D = hU0(H);
                if (D) J.add(D.toolUseId)
            }
        } let X = new Map;
    for (let K of A)
        if (K.type === "user") {
            for (let V of K.message.content)
                if (V.type === "tool_result" && J.has(V.tool_use_id)) X.set(V.tool_use_id, K)
        } let I = [],
        W = new Set;
    for (let K of A) {
        let V = hU0(K);
        if (V) {
            let H = `${V.messageId}:${V.toolName}`,
                D = Y.get(H);
            if (D) {
                if (!W.has(H)) {
                    W.add(H);
                    let F = D[0],
                        E = [];
                    for (let $ of D) {
                        let L = $.message.content[0].id,
                            N = X.get(L);
                        if (N) E.push(N)
                    }
                    let z = {
                        type: "grouped_tool_use",
                        toolName: V.toolName,
                        messages: D,
                        results: E,
                        displayMessage: F,
                        uuid: `grouped-${F.uuid}`,
                        timestamp: F.timestamp,
                        messageId: V.messageId
                    };
                    I.push(z)
                }
                continue
            }
        }
        if (K.type === "user") {
            let H = K.message.content.filter((D) => D.type === "tool_result");
            if (H.length > 0) {
                if (H.every((F) => J.has(F.tool_use_id))) continue
            }
        }
        I.push(K)
    }
    return {
        messages: I
    }
}

