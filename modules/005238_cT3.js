function cT3() {
    if (F0(process.env.ENABLE_TOOL_SEARCH)) return "tst";
    if (F0(process.env.ENABLE_MCP_CLI)) return "mcp-cli";
    if (AI(process.env.ENABLE_MCP_CLI)) return "standard";
    if (AI(process.env.ENABLE_TOOL_SEARCH)) return "standard";
    return "tst"
}

