function mK7() {
    if (process.env.ENABLE_TOOL_SEARCH !== void 0) return "external_tool_search_env_var";
    if (process.env.ENABLE_EXPERIMENTAL_MCP_CLI !== void 0) return "external_mcp_cli_env_var";
    return "external_default"
}

