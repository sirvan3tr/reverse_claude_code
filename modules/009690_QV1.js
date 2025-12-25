function QV1(A, Q, B = H07) {
    let G = ym(B),
        Z = new Map,
        Y = new Map;
    for (let J of A)
        if (J.type === "assistant" && Array.isArray(J.message.content)) {
            for (let X of J.message.content)
                if (X.type === "tool_use" && X.name === T3) {
                    let I = X.input;
                    if (I?.file_path && I?.offset === void 0 && I?.limit === void 0) {
                        let W = q4(I.file_path, Q);
                        Z.set(X.id, W)
                    }
                } else if (X.type === "tool_use" && X.name === FI) {
                let I = X.input;
                if (I?.file_path && I?.content) {
                    let W = q4(I.file_path, Q);
                    Y.set(X.id, {
                        filePath: W,
                        content: I.content
                    })
                }
            }
        } for (let J of A)
        if (J.type === "user" && Array.isArray(J.message.content)) {
            for (let X of J.message.content)
                if (X.type === "tool_result" && X.tool_use_id) {
                    let I = Z.get(X.tool_use_id);
                    if (I && typeof X.content === "string") {
                        let H = X.content.replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, "").split(`
`).map((D) => {
                            let F = D.match(/^\s*\d+→(.*)$/);
                            return F ? F[1] : D
                        }).join(`
`).trim();
                        if (J.timestamp) {
                            let D = new Date(J.timestamp).getTime();
                            G.set(I, {
                                content: H,
                                timestamp: D,
                                offset: void 0,
                                limit: void 0
                            })
                        }
                    }
                    let W = Y.get(X.tool_use_id);
                    if (W && J.timestamp) {
                        let K = new Date(J.timestamp).getTime();
                        G.set(W.filePath, {
                            content: W.content,
                            timestamp: K,
                            offset: void 0,
                            limit: void 0
                        })
                    }
                }
        } return G
}
