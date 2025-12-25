function xzB(A) {
    return A.type === "tool_use" || A.type === "server_tool_use" || A.type === "mcp_tool_use"
}

