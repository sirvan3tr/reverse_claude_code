function l51() {
    return parseInt(process.env.MCP_TIMEOUT || "", 10) || 30000
}

