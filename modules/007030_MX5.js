function MX5(A, Q, B) {
    try {
        let G = -1;
        for (let X = 0; X < B.length; X++) {
            let I = B[X];
            if (!I) continue;
            let W = I.message.content;
            if (Array.isArray(W)) {
                for (let K of W)
                    if (K.type === "tool_use" && "id" in K && K.id === A) {
                        G = X;
                        break
                    }
            }
            if (G !== -1) break
        }
        let Z = -1;
        for (let X = 0; X < Q.length; X++) {
            let I = Q[X];
            if (!I) continue;
            if (I.type === "assistant" && "message" in I) {
                let W = I.message.content;
                if (Array.isArray(W)) {
                    for (let K of W)
                        if (K.type === "tool_use" && "id" in K && K.id === A) {
                            Z = X;
                            break
                        }
                }
            }
            if (Z !== -1) break
        }
        let Y = [];
        for (let X = G + 1; X < B.length; X++) {
            let I = B[X];
            if (!I) continue;
            let W = I.message.content;
            if (Array.isArray(W))
                for (let K of W) {
                    let V = I.message.role;
                    if (K.type === "tool_use" && "id" in K) Y.push(`${V}:tool_use:${K.id}`);
                    else if (K.type === "tool_result" && "tool_use_id" in K) Y.push(`${V}:tool_result:${K.tool_use_id}`);
                    else if (K.type === "text") Y.push(`${V}:text`);
                    else if (K.type === "thinking") Y.push(`${V}:thinking`);
                    else if (K.type === "image") Y.push(`${V}:image`);
                    else Y.push(`${V}:${K.type}`)
                } else if (typeof W === "string") Y.push(`${I.message.role}:string_content`)
        }
        let J = [];
        for (let X = Z + 1; X < Q.length; X++) {
            let I = Q[X];
            if (!I) continue;
            switch (I.type) {
                case "user":
                case "assistant": {
                    if ("message" in I) {
                        let W = I.message.content;
                        if (Array.isArray(W))
                            for (let K of W) {
                                let V = I.message.role;
                                if (K.type === "tool_use" && "id" in K) J.push(`${V}:tool_use:${K.id}`);
                                else if (K.type === "tool_result" && "tool_use_id" in K) J.push(`${V}:tool_result:${K.tool_use_id}`);
                                else if (K.type === "text") J.push(`${V}:text`);
                                else if (K.type === "thinking") J.push(`${V}:thinking`);
                                else if (K.type === "image") J.push(`${V}:image`);
                                else J.push(`${V}:${K.type}`)
                            } else if (typeof W === "string") J.push(`${I.message.role}:string_content`)
                    }
                    break
                }
                case "attachment":
                    if ("attachment" in I) J.push(`attachment:${I.attachment.type}`);
                    break;
                case "system":
                    if ("subtype" in I) J.push(`system:${I.subtype}`);
                    break;
                case "progress":
                    if ("progress" in I && I.progress && typeof I.progress === "object" && "type" in I.progress) J.push(`progress:${I.progress.type??"unknown"}`);
                    else J.push("progress:unknown");
                    break
            }
        }
        n("tengu_tool_use_tool_result_mismatch_error", {
            toolUseId: A,
            normalizedSequence: Y.join(", "),
            preNormalizedSequence: J.join(", "),
            normalizedMessageCount: B.length,
            originalMessageCount: Q.length,
            normalizedToolUseIndex: G,
            originalToolUseIndex: Z
        })
    } catch (G) {}
}

