async function yD1(A, {
    server: Q,
    toolName: B
}) {
    let G = A.find((Y) => Y.name === `mcp__${Q}__${B}`);
    if (!G) return null;
    let Z = "";
    if (typeof G.description === "string") Z = G.description;
    else if (typeof G.description === "function") try {
        Z = await G.description({}, {
            isNonInteractiveSession: !0,
            toolPermissionContext: TN(),
            tools: []
        }) || ""
    } catch {}
    return {
        server: Q,
        name: B,
        fullName: G.name,
        description: Z,
        inputSchema: G.inputJSONSchema || {}
    }
}
