function vw0(A) {
    let {
        serverName: Q,
        logger: B
    } = A, G = pe2(A), Z = new ikA({
        name: Q,
        version: "1.0.0"
    }, {
        capabilities: {
            tools: {},
            logging: {}
        }
    });
    return Z.setRequestHandler(zjA, async () => {
        if (A.isDisabled?.()) return {
            tools: []
        };
        return {
            tools: xDA
        }
    }), Z.setRequestHandler(wBA, async (Y) => {
        return B.info(`[${Q}] Executing tool: ${Y.params.name}`), await le2(A, G, Y.params.name, Y.params.arguments || {})
    }), G.setNotificationHandler((Y) => {
        B.info(`[${Q}] Forwarding MCP notification: ${Y.method}`), Z.notification({
            method: Y.method,
            params: Y.params
        }).catch((J) => {
            B.info(`[${Q}] Failed to forward MCP notification: ${J.message}`)
        })
    }), G.ensureConnected().catch((Y) => {
        B.info(`[${Q}] Initial socket connection failed:`, Y)
    }), Z
}
