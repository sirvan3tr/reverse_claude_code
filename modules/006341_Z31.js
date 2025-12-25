var Z31 = O(() => {
    o2();
    nH();
    A02();
    Zt3 = m.object({
        server: m.string().describe("The MCP server name"),
        uri: m.string().describe("The resource URI to read")
    }), Yt3 = m.object({
        contents: m.array(m.object({
            uri: m.string().describe("Resource URI"),
            mimeType: m.string().optional().describe("MIME type of the content"),
            text: m.string().optional().describe("Text content of the resource")
        }))
    }), Km = {
        isEnabled() {
            return !0
        },
        isConcurrencySafe() {
            return !0
        },
        isReadOnly() {
            return !0
        },
        name: "ReadMcpResourceTool",
        async description() {
            return i12
        },
        async prompt() {
            return n12
        },
        inputSchema: Zt3,
        outputSchema: Yt3,
        async call(A, {
            options: {
                mcpClients: Q
            }
        }) {
            let {
                server: B,
                uri: G
            } = A, Z = Q.find((X) => X.name === B);
            if (!Z) throw Error(`Server "${B}" not found. Available servers: ${Q.map((X)=>X.name).join(", ")}`);
            if (Z.type !== "connected") throw Error(`Server "${B}" is not connected`);
            let Y = Z;
            if (!Y.capabilities?.resources) throw Error(`Server "${B}" does not support resources`);
            return {
                data: await Y.client.request({
                    method: "resources/read",
                    params: {
                        uri: G
                    }
                }, UBA)
            }
        },
        async checkPermissions(A) {
            return {
                behavior: "allow",
                updatedInput: A
            }
        },
        renderToolUseMessage: a12,
        userFacingName: o12,
        renderToolUseRejectedMessage: r12,
        renderToolUseErrorMessage: s12,
        renderToolUseProgressMessage: t12,
        renderToolResultMessage: e12,
        mapToolResultToToolResultBlockParam(A, Q) {
            return {
                tool_use_id: Q,
                type: "tool_result",
                content: JSON.stringify(A)
            }
        }
    }
});

