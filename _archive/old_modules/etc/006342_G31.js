var G31 = O(() => {
    o2();
    nH();
    c1();
    l12();
    Bt3 = m.object({
        server: m.string().optional().describe("Optional server name to filter resources by")
    }), Gt3 = m.array(m.object({
        uri: m.string().describe("Resource URI"),
        name: m.string().describe("Resource name"),
        mimeType: m.string().optional().describe("MIME type of the resource"),
        description: m.string().optional().describe("Resource description"),
        server: m.string().describe("Server that provides this resource")
    })), Wm = {
        isEnabled() {
            return !0
        },
        isConcurrencySafe() {
            return !0
        },
        isReadOnly() {
            return !0
        },
        name: "ListMcpResourcesTool",
        async description() {
            return h12
        },
        async prompt() {
            return g12
        },
        inputSchema: Bt3,
        outputSchema: Gt3,
        async call(A, {
            options: {
                mcpClients: Q
            }
        }) {
            let B = [],
                {
                    server: G
                } = A,
                Z = G ? Q.filter((Y) => Y.name === G) : Q;
            if (G && Z.length === 0) throw Error(`Server "${G}" not found. Available servers: ${Q.map((Y)=>Y.name).join(", ")}`);
            for (let Y of Z) {
                if (Y.type !== "connected") continue;
                let J = Y;
                try {
                    if (!J.capabilities?.resources) continue;
                    let X = await J.client.request({
                        method: "resources/list"
                    }, $BA);
                    if (!X.resources) continue;
                    let I = X.resources.map((W) => ({
                        ...W,
                        server: Y.name
                    }));
                    B.push(...I)
                } catch (X) {
                    pY(Y.name, `Failed to fetch resources: ${X instanceof Error?X.message:String(X)}`)
                }
            }
            return {
                data: B
            }
        },
        async checkPermissions(A) {
            return {
                behavior: "allow",
                updatedInput: A
            }
        },
        renderToolUseMessage: u12,
        userFacingName: () => "listMcpResources",
        renderToolUseRejectedMessage: m12,
        renderToolUseErrorMessage: d12,
        renderToolUseProgressMessage: p12,
        renderToolResultMessage: c12,
        mapToolResultToToolResultBlockParam(A, Q) {
            return {
                tool_use_id: Q,
                type: "tool_result",
                content: JSON.stringify(A)
            }
        }
    }
});
