function OPA(A) {
    let {
        configObject: Q,
        expandVars: B,
        scope: G,
        filePath: Z
    } = A, Y = h02.safeParse(Q);
    if (!Y.success) return {
        config: null,
        errors: Y.error.issues.map((I) => ({
            ...Z && {
                file: Z
            },
            path: I.path.join("."),
            message: "Does not adhere to MCP server configuration schema",
            mcpErrorMetadata: {
                scope: G,
                severity: "fatal"
            }
        }))
    };
    let J = [],
        X = {};
    for (let [I, W] of Object.entries(Y.data.mcpServers)) {
        let K = W;
        if (B) {
            let {
                expanded: V,
                missingVars: H
            } = W85(W);
            if (H.length > 0) J.push({
                ...Z && {
                    file: Z
                },
                path: `mcpServers.${I}`,
                message: `Missing environment variables: ${H.join(", ")}`,
                suggestion: `Set the following environment variables: ${H.join(", ")}`,
                mcpErrorMetadata: {
                    scope: G,
                    serverName: I,
                    severity: "warning"
                }
            });
            K = V
        }
        if (kQ() === "windows" && (!K.type || K.type === "stdio") && (K.command === "npx" || K.command.endsWith("\\npx") || K.command.endsWith("/npx"))) J.push({
            ...Z && {
                file: Z
            },
            path: `mcpServers.${I}`,
            message: "Windows requires 'cmd /c' wrapper to execute npx",
            suggestion: 'Change command to "cmd" with args ["/c", "npx", ...]. See: https://code.claude.com/docs/en/mcp#configure-mcp-servers',
            mcpErrorMetadata: {
                scope: G,
                serverName: I,
                severity: "warning"
            }
        });
        X[I] = K
    }
    return {
        config: {
            mcpServers: X
        },
        errors: J
    }
}

