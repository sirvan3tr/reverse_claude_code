function eU0(A, Q) {
    let B = new Map;
    for (let J of A) {
        if (s69(J)) {
            let X = J.message.content[0]?.id;
            if (X) {
                if (!B.has(X)) B.set(X, {
                    toolUse: null,
                    preHooks: [],
                    toolResult: null,
                    postHooks: []
                });
                B.get(X).toolUse = J
            }
            continue
        }
        if (iDA(J) && J.attachment.hookEvent === "PreToolUse") {
            let X = J.attachment.toolUseID;
            if (!B.has(X)) B.set(X, {
                toolUse: null,
                preHooks: [],
                toolResult: null,
                postHooks: []
            });
            B.get(X).preHooks.push(J);
            continue
        }
        if (J.type === "user" && J.message.content[0]?.type === "tool_result") {
            let X = J.message.content[0].tool_use_id;
            if (!B.has(X)) B.set(X, {
                toolUse: null,
                preHooks: [],
                toolResult: null,
                postHooks: []
            });
            B.get(X).toolResult = J;
            continue
        }
        if (iDA(J) && J.attachment.hookEvent === "PostToolUse") {
            let X = J.attachment.toolUseID;
            if (!B.has(X)) B.set(X, {
                toolUse: null,
                preHooks: [],
                toolResult: null,
                postHooks: []
            });
            B.get(X).postHooks.push(J);
            continue
        }
    }
    let G = [],
        Z = new Set;
    for (let J of A) {
        if (s69(J)) {
            let X = J.message.content[0]?.id;
            if (X && !Z.has(X)) {
                Z.add(X);
                let I = B.get(X);
                if (I && I.toolUse) {
                    if (G.push(I.toolUse), G.push(...I.preHooks), I.toolResult) G.push(I.toolResult);
                    G.push(...I.postHooks)
                }
            }
            continue
        }
        if (iDA(J) && (J.attachment.hookEvent === "PreToolUse" || J.attachment.hookEvent === "PostToolUse")) continue;
        if (J.type === "user" && J.message.content[0]?.type === "tool_result") continue;
        if (J.type === "system" && J.subtype === "api_error") {
            let X = G.at(-1);
            if (X?.type === "system" && X.subtype === "api_error") G[G.length - 1] = J;
            else G.push(J);
            continue
        }
        G.push(J)
    }
    for (let J of Q) G.push(J);
    let Y = G.at(-1);
    return G.filter((J) => J.type !== "system" || J.subtype !== "api_error" || J === Y)
}

