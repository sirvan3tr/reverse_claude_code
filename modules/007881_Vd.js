async function Vd(A, Q, B) {
    if (RJ1 = !1, F0(process.env.DISABLE_MICROCOMPACT)) return {
        messages: A
    };
    F0(process.env.USE_API_CONTEXT_MANAGEMENT);
    let G = Q !== void 0,
        Z = G ? Q : Ny5,
        Y = [],
        J = new Map;
    for (let D of A)
        if ((D.type === "user" || D.type === "assistant") && Array.isArray(D.message.content)) {
            for (let F of D.message.content)
                if (F.type === "tool_use" && Oy5.has(F.name)) {
                    if (!SH0.has(F.id)) Y.push(F.id)
                } else if (F.type === "tool_result" && Y.includes(F.tool_use_id)) {
                let E = My5(F.tool_use_id, F);
                J.set(F.tool_use_id, E)
            }
        } let X = Y.slice(-Ly5),
        I = Array.from(J.values()).reduce((D, F) => D + F, 0),
        W = 0,
        K = new Set;
    for (let D of Y) {
        if (X.includes(D)) continue;
        if (I - W > Z) K.add(D), W += J.get(D) || 0
    }
    if (!G) {
        let D = gK(A);
        if (!T9A(D).isAboveWarningThreshold || W < qy5) K.clear(), W = 0
    }
    let V = (D) => {
        return SH0.has(D) || K.has(D)
    };
    if (K.size > 0, K.size > 0) A.filter((F) => F && F.type === "attachment" && F.attachment.type === "memory" && !xH0.has(F.uuid)).map((F) => ({
        uuid: F.uuid
    })).forEach((F) => xH0.add(F.uuid));
    let H = [];
    for (let D of A) {
        if (D.type === "attachment" && xH0.has(D.uuid)) continue;
        if (D.type !== "user" && D.type !== "assistant") {
            H.push(D);
            continue
        }
        if (!Array.isArray(D.message.content)) {
            H.push(D);
            continue
        }
        if (D.type === "user") {
            let F = [],
                E = !1;
            for (let z of D.message.content)
                if (z.type === "tool_result" && V(z.tool_use_id) && z.content && !wy5(z.content)) {
                    E = !0;
                    let $ = R50;
                    if (await $X("tengu_compact_mc_files")) {
                        let L = await mBA(z.content, z.tool_use_id);
                        if (!dBA(L)) $ = `${t81}Tool result saved to: ${L.filepath}

Use ${T3} to view${M50}`
                    }
                    F.push({
                        ...z,
                        content: $
                    })
                } else F.push(z);
            if (F.length > 0) {
                let z = E ? void 0 : D.toolUseResult;
                H.push({
                    ...D,
                    message: {
                        ...D.message,
                        content: F
                    },
                    toolUseResult: z
                })
            }
        } else {
            let F = [];
            for (let E of D.message.content) F.push(E);
            H.push({
                ...D,
                message: {
                    ...D.message,
                    content: F
                }
            })
        }
    }
    if (B && K.size > 0) {
        let D = new Map,
            F = new Set;
        for (let E of A)
            if ((E.type === "user" || E.type === "assistant") && Array.isArray(E.message.content)) {
                for (let z of E.message.content)
                    if (z.type === "tool_use" && z.name === T3) {
                        let $ = z.input?.file_path;
                        if (typeof $ === "string")
                            if (K.has(z.id)) D.set($, z.id);
                            else F.add($)
                    }
            } for (let [E] of D)
            if (!F.has(E)) B.readFileState.delete(E)
    }
    for (let D of K) SH0.add(D);
    if (K.size > 0) return n("tengu_microcompact", {
        toolsCompacted: K.size,
        totalUncompactedTokens: I,
        tokensAfterCompaction: I - W,
        tokensSaved: W,
        triggerType: G ? "manual" : "auto"
    }), RJ1 = !0, _y5(), {
        messages: H
    };
    return {
        messages: H
    }
}

