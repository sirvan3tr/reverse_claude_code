async function FV9() {
    let A = new EV9,
        Q = {
            serverName: "Claude in Chrome",
            logger: A,
            socketPath: NPA(),
            clientTypeId: "claude-code",
            onAuthenticationError: () => {
                A.warn("Authentication error occurred. Please ensure you are logged into the Claude browser extension.")
            },
            onToolCallDisconnected: () => {
                return `Browser extension is not connected. Please ensure the Claude browser extension is installed and running (${bI7}). If this is your first time connecting to Chrome, you may need to restart Chrome for the installation to take effect.`
            }
        },
        B = vw0(Q),
        G = new _fA;
    k("[Claude in Chrome] Starting MCP server"), await B.connect(G), k("[Claude in Chrome] MCP server started")
}
