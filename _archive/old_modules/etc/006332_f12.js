var f12 = O(() => {
    o2();
    T50();
    At3 = m.object({}).passthrough(), Qt3 = m.string().describe("MCP tool execution result"), b12 = {
        isMcp: !0,
        isEnabled() {
            return !0
        },
        isConcurrencySafe() {
            return !1
        },
        isReadOnly() {
            return !1
        },
        isDestructive() {
            return !1
        },
        isOpenWorld() {
            return !1
        },
        name: "mcp",
        async description() {
            return S12
        },
        async prompt() {
            return P12
        },
        inputSchema: At3,
        outputSchema: Qt3,
        async call() {
            return {
                data: ""
            }
        },
        async checkPermissions() {
            return {
                behavior: "passthrough",
                message: "MCPTool requires permission."
            }
        },
        renderToolUseMessage: x12,
        userFacingName: () => "mcp",
        renderToolUseRejectedMessage: y12,
        renderToolUseErrorMessage: v12,
        renderToolUseProgressMessage: k12,
        renderToolResultMessage: B31,
        mapToolResultToToolResultBlockParam(A, Q) {
            return {
                tool_use_id: Q,
                type: "tool_result",
                content: A
            }
        }
    }
});
