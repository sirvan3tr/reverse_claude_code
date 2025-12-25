async function fx5(A, Q) {
    let B = mx5(A);
    if (B.length === 0) return [];
    let G = Q.options.mcpClients || [];
    return (await Promise.all(B.map(async (Y) => {
        try {
            let [J, ...X] = Y.split(":"), I = X.join(":");
            if (!J || !I) return n("tengu_at_mention_mcp_resource_error", {}), null;
            let W = G.find((H) => H.name === J);
            if (!W || W.type !== "connected") return n("tengu_at_mention_mcp_resource_error", {}), null;
            let V = (Q.options.mcpResources?.[J] || []).find((H) => H.uri === I);
            if (!V) return n("tengu_at_mention_mcp_resource_error", {}), null;
            try {
                let H = await W.client.readResource({
                    uri: I
                });
                return n("tengu_at_mention_mcp_resource_success", {}), {
                    type: "mcp_resource",
                    server: J,
                    uri: I,
                    name: V.name || I,
                    description: V.description,
                    content: H
                }
            } catch (H) {
                return n("tengu_at_mention_mcp_resource_error", {}), t(H), null
            }
        } catch {
            return n("tengu_at_mention_mcp_resource_error", {}), null
        }
    }))).filter((Y) => Y !== null)
}
