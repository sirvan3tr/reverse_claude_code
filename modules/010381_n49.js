var n49 = O(() => {
    o2();
    p49();
    yu();
    Q0();
    e2();
    $27 = m.object({
        query: m.string().describe('Query to find MCP tools. Use "select:<tool_name>" for direct selection, or keywords to search.'),
        max_results: m.number().optional().default(5).describe("Maximum number of results to return (default: 5)")
    }), U27 = m.object({
        matches: m.array(m.string()),
        query: m.string(),
        total_mcp_tools: m.number()
    });
    l49 = W0(async (A, Q) => {
        let B = Q.find((G) => G.name === A);
        if (!B) return "";
        return B.prompt({
            getToolPermissionContext: async () => ({
                mode: "default",
                additionalWorkingDirectories: new Map,
                alwaysAllowRules: {},
                alwaysDenyRules: {},
                alwaysAskRules: {},
                isBypassPermissionsModeAvailable: !1
            }),
            tools: Q,
            agents: []
        })
    }, (A) => A);
    i49 = {
        isEnabled() {
            return rv()
        },
        isConcurrencySafe() {
            return !0
        },
        isReadOnly() {
            return !0
        },
        name: mV1,
        async description(A, {
            tools: Q
        }) {
            return hq0(Q)
        },
        async prompt({
            tools: A
        }) {
            return hq0(A)
        },
        inputSchema: $27,
        outputSchema: U27,
        async call(A, {
            options: {
                tools: Q
            }
        }) {
            let {
                query: B,
                max_results: G = 5
            } = A, Z = Q.filter((X) => X.isMcp);
            q27(Z);
            let Y = B.match(/^select:(.+)$/i);
            if (Y) {
                let X = Y[1].trim(),
                    I = Z.find((W) => W.name === X);
                if (!I) return k(`MCPSearchTool: select failed - tool not found: ${X}`), gq0([], B, Z.length);
                return k(`MCPSearchTool: selected "${X}"`), gq0([I.name], B, Z.length)
            }
            let J = await N27(B, Z, Q, G);
            return k(`MCPSearchTool: keyword search for "${B}", found ${J.length} matches`), gq0(J, B, Z.length)
        },
        async checkPermissions(A) {
            return {
                behavior: "allow",
                updatedInput: A
            }
        },
        renderToolUseMessage: h49,
        userFacingName: () => "MCPSearch",
        renderToolUseRejectedMessage: g49,
        renderToolUseErrorMessage: u49,
        renderToolUseProgressMessage: m49,
        renderToolResultMessage: d49,
        mapToolResultToToolResultBlockParam(A, Q) {
            return {
                type: "tool_result",
                tool_use_id: Q,
                content: A.matches.map((B) => ({
                    type: "tool_reference",
                    tool_name: B
                }))
            }
        }
    }
});
