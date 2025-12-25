function QIA() {
    if (F0(process.env.ENABLE_TOOL_SEARCH)) return "tst";
    if (F0(process.env.ENABLE_EXPERIMENTAL_MCP_CLI)) return "mcp-cli";
    if (AI(process.env.ENABLE_TOOL_SEARCH)) return "standard";
    if (AI(process.env.ENABLE_EXPERIMENTAL_MCP_CLI)) return "standard";
    if (!YW()) try {
        if ($M("tengu_mcp_tool_search", !1)) return "tst"
    } catch {}
    return "standard"
}

