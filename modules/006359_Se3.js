function Se3() {
    let A = parseInt(process.env.MCP_OAUTH_CALLBACK_PORT || "", 10);
    return A > 0 ? A : void 0
}
