function pN0({
    serverName: A,
    onComplete: Q
}) {
    let [B] = A2(), [G] = LQ(), Z = zDA(), [Y, J] = BE.useState(!0), [X, I] = BE.useState(null);
    if (BE.useEffect(() => {
            async function W() {
                try {
                    if (!G.mcp.clients.find((H) => H.name === A)) {
                        I(`MCP server "${A}" not found`), J(!1);
                        return
                    }
                    switch ((await Z(A)).client.type) {
                        case "connected":
                            Q(`Successfully reconnected to ${A}`);
                            break;
                        case "needs-auth":
                            I(`${A} requires authentication`), J(!1), Q(`${A} requires authentication. Use /mcp to authenticate.`);
                            break;
                        case "pending":
                        case "failed":
                        case "disabled":
                            I(`Failed to reconnect to ${A}`), J(!1), Q(`Failed to reconnect to ${A}`);
                            break
                    }
                } catch (K) {
                    let V = K instanceof Error ? K.message : String(K);
                    I(V), J(!1), Q(`Error: ${V}`)
                }
            }
            W()
        }, [A, Z, G.mcp.clients, Q]), Y) return BE.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        padding: 1
    }, BE.default.createElement(C, {
        color: "text"
    }, "Reconnecting to ", BE.default.createElement(C, {
        bold: !0
    }, A)), BE.default.createElement(T, null, BE.default.createElement(b9, null), BE.default.createElement(C, null, " Establishing connection to MCP server")));
    if (X) return BE.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        padding: 1
    }, BE.default.createElement(T, null, BE.default.createElement(C, null, sQ("error", B)(G1.cross), " "), BE.default.createElement(C, {
        color: "error"
    }, "Failed to reconnect to ", A)), BE.default.createElement(C, {
        dimColor: !0
    }, "Error: ", X));
    return null
}
