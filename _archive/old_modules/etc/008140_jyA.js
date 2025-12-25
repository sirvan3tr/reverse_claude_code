async function jyA(A, Q, B, G, Z) {
    let Y = A.filter((F) => F.isMcp),
        J = [],
        X = await Promise.all(Y.map((F) => _yA([F], Q, B, G))),
        I = X.reduce((F, E) => F + (E || 0), 0),
        {
            isToolSearchEnabled: W
        } = await Promise.resolve().then(() => (yu(), fmB)),
        K = W(),
        V = new Set;
    if (K && Z) {
        let F = new Set(Y.map((E) => E.name));
        for (let E of Z)
            if (E.type === "assistant") {
                for (let z of E.message.content)
                    if ("type" in z && z.type === "tool_use" && "name" in z && typeof z.name === "string" && F.has(z.name)) V.add(z.name)
            }
    }
    for (let [F, E] of Y.entries()) J.push({
        name: E.name,
        serverName: E.name.split("__")[1] || "unknown",
        tokens: X[F],
        isLoaded: V.has(E.name)
    });
    let H = 0,
        D = 0;
    for (let F of J)
        if (F.isLoaded) H += F.tokens;
        else if (K) D += F.tokens;
    return {
        mcpToolTokens: K ? H : I,
        mcpToolDetails: J,
        deferredToolTokens: D,
        loadedMcpToolNames: V
    }
}
