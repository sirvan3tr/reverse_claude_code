function Q67({
    action: A,
    target: Q,
    onComplete: B
}) {
    let [G] = LQ(), Z = Gs(), Y = ws.useRef(!1);
    return ws.useEffect(() => {
        if (Y.current) return;
        Y.current = !0;
        let J = A === "enable",
            X = G.mcp.clients.filter((W) => W.name !== "ide"),
            I = Q === "all" ? X.filter((W) => J ? W.type === "disabled" : W.type !== "disabled") : X.filter((W) => W.name === Q);
        if (I.length === 0) {
            B(Q === "all" ? `All MCP servers are already ${J?"enabled":"disabled"}` : `MCP server "${Q}" not found`);
            return
        }
        for (let W of I) Z(W.name);
        B(Q === "all" ? `${J?"Enabled":"Disabled"} ${I.length} MCP server(s)` : `MCP server "${Q}" ${J?"enabled":"disabled"}`)
    }, [A, Q, G.mcp.clients, Z, B]), null
}
