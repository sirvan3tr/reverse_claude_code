async function y82(A, Q) {
    let B = [],
        G = [],
        Z = await Promise.allSettled(Object.entries(A).map(async ([Y, J]) => {
            let X = new HZ0(Y, Q),
                I = new I81({
                    name: "claude-code",
                    version: {
                        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                        PACKAGE_URL: "@anthropic-ai/claude-code",
                        README_URL: "https://code.claude.com/docs/en/overview",
                        VERSION: "2.0.76",
                        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                        BUILD_TIME: "2025-12-22T23:56:12Z"
                    }.VERSION ?? "unknown"
                }, {
                    capabilities: {}
                });
            try {
                await I.connect(X);
                let W = I.getServerCapabilities(),
                    K = {
                        type: "connected",
                        name: Y,
                        capabilities: W || {},
                        client: I,
                        config: {
                            ...J,
                            scope: "dynamic"
                        },
                        cleanup: async () => {
                            await I.close()
                        }
                    },
                    V = [];
                if (W?.tools) {
                    let H = await JKA(K);
                    V.push(...H)
                }
                return {
                    client: K,
                    tools: V
                }
            } catch (W) {
                return pY(Y, `Failed to connect SDK MCP server: ${W}`), {
                    client: {
                        type: "failed",
                        name: Y,
                        config: {
                            ...J,
                            scope: "user"
                        }
                    },
                    tools: []
                }
            }
        }));
    for (let Y of Z)
        if (Y.status === "fulfilled") B.push(Y.value.client), G.push(...Y.value.tools);
    return {
        clients: B,
        tools: G
    }
}
