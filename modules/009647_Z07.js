async function Z07(A, Q, B, G, Z, Y, J, X, I, W, K, V, H, D) {
    let F = null,
        E = [],
        z = [];
    if (typeof A === "string") F = A;
    else if (A.length > 0) {
        _G("query_image_processing_start");
        let j = [];
        for (let b of A)
            if (b.type === "image") {
                let S = await RDB(b);
                if (S.dimensions) {
                    let u = HLA(S.dimensions);
                    if (u) z.push(u)
                }
                j.push(S.block)
            } else j.push(b);
        _G("query_image_processing_end");
        let P = j[j.length - 1];
        if (P?.type === "text") F = P.text, E = [...j.slice(0, -1)];
        else E = j
    }
    if (F === null && Q !== "prompt") throw Error(`Mode: ${Q} requires a string input.`);
    let $ = Y ? Object.values(Y).filter((j) => j.type === "image") : [],
        L = $.map((j) => j.id),
        N = $.map((j) => {
            let P = j.dimensions ? HLA(j.dimensions) : null;
            if (P) z.push(P);
            return {
                type: "image",
                source: {
                    type: "base64",
                    media_type: j.mediaType || "image/png",
                    data: j.content
                }
            }
        });
    if (Y) mo2(Y);
    let M = F !== null && (Q !== "prompt" || !F.startsWith("/"));
    _G("query_attachment_loading_start");
    let R = M ? await DX1(FHA(F, Z, J ?? null, [], X, H)) : [];
    if (_G("query_attachment_loading_end"), F !== null && Q === "bash") return oK1(await at2(F, E, R, Z, G, B), z);
    if (F !== null && Q === "background") return oK1(await lt2(F, E, R, Z, G, B), z);
    if (F !== null && F.startsWith("/")) return oK1(await Od2(F, E, N, R, Z, B, G, I, W), z);
    if (F !== null && Q === "prompt") {
        let j = F.trim(),
            P = R.find((b) => b.attachment.type === "agent_mention");
        if (P) {
            let b = `@agent-${P.attachment.agentType}`,
                S = j === b,
                u = j.startsWith(b) && !S;
            n("tengu_subagent_at_mention", {
                is_subagent_only: S,
                is_prefix: u
            })
        }
    }
    return oK1(rt2(A, N, L, R, B, I, K, V, D), z)
}

