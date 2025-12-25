async function z6A(A, Q, B = 1e4) {
    let G = KV9();
    if (!G) throw Error("MCP CLI endpoint not enabled");
    try {
        let Z = await SQ({
            method: "POST",
            url: `${G.url}/mcp`,
            data: Q,
            headers: {
                Authorization: `Bearer ${G.key}`,
                "Content-Type": "application/json"
            },
            timeout: B,
            validateStatus: () => !0
        });
        if (Z.status >= 400) {
            let Y = pB.object({
                    error: pB.string().optional(),
                    type: pB.string().optional()
                }).safeParse(Z.data),
                J = Y.success ? Y.data : {},
                X = Error(J.error || `HTTP ${Z.status}: ${Z.statusText}`);
            if (J.type) X.name = J.type;
            throw X
        }
        return A.parse(Z.data)
    } catch (Z) {
        if (SQ.isAxiosError(Z)) {
            if (Z.code === "ECONNREFUSED") throw Error("Connection refused - is the MCP endpoint running?");
            if (Z.code === "ETIMEDOUT" || Z.message.includes("timeout")) throw Error("Request timeout");
            if (Z.message.startsWith("HTTP ")) throw Z;
            throw Error(`Network error: ${Z.message}`)
        }
        throw Z
    }
}
