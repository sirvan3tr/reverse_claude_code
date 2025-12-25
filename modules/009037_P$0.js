async function P$0(A, Q, B, G = !1, Z = []) {
    if (!A && !G) return [];
    let [Y, J, X] = await Promise.all([yc2(A, G), Promise.resolve(Es5(B, A, G)), Promise.resolve(zs5(Z, A, G))]), I = Y.map((H) => ({
        type: "file",
        displayText: H.displayText,
        description: H.description,
        path: H.displayText,
        filename: tc2.basename(H.displayText),
        score: H.metadata?.score
    })), W = Object.values(Q).flat().map((H) => ({
        type: "mcp_resource",
        displayText: `${H.server}:${H.uri}`,
        description: H.name + (H.description ? ` - ${H.description}` : ""),
        server: H.server,
        uri: H.uri,
        name: H.name || H.uri
    }));
    if (!A) return [...X, ...I, ...W, ...J].slice(0, T$0).map(rc2);
    let K = [...X, ...W, ...J],
        V = [];
    for (let H of I) V.push({
        source: H,
        score: H.score ?? 0.5
    });
    if (K.length > 0) {
        let D = new Wq(K, {
            includeScore: !0,
            threshold: 0.6,
            keys: [{
                name: "displayText",
                weight: 2
            }, {
                name: "name",
                weight: 3
            }, {
                name: "server",
                weight: 1
            }, {
                name: "description",
                weight: 1
            }, {
                name: "agentType",
                weight: 3
            }, {
                name: "serverName",
                weight: 3
            }]
        }).search(A, {
            limit: T$0
        });
        for (let F of D) V.push({
            source: F.item,
            score: F.score ?? 0.5
        })
    }
    return V.sort((H, D) => H.score - D.score), V.slice(0, T$0).map((H) => H.source).map(rc2)
}
