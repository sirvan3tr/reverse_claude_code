async function V85(A, Q) {
    if (!Q.headersHelper) return null;
    if ("scope" in Q && K85(Q) && !q9()) {
        if (!uZ(!0)) {
            let G = Error(`Security: headersHelper for MCP server '${A}' executed before workspace trust is confirmed. If you see this message, post in ${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.FEEDBACK_CHANNEL}.`);
            return OO("MCP headersHelper invoked before trust check", G), n("tengu_mcp_headersHelper_missing_trust", {}), null
        }
    }
    try {
        QQ(A, "Executing headersHelper to get dynamic headers");
        let B = await g6(Q.headersHelper, [], {
            shell: !0,
            timeout: 1e4
        });
        if (B.code !== 0 || !B.stdout) throw Error(`headersHelper for MCP server '${A}' did not return a valid value`);
        let G = B.stdout.trim(),
            Z = JSON.parse(G);
        if (typeof Z !== "object" || Z === null || Array.isArray(Z)) throw Error(`headersHelper for MCP server '${A}' must return a JSON object with string key-value pairs`);
        for (let [Y, J] of Object.entries(Z))
            if (typeof J !== "string") throw Error(`headersHelper for MCP server '${A}' returned non-string value for key "${Y}": ${typeof J}`);
        return QQ(A, `Successfully retrieved ${Object.keys(Z).length} headers from headersHelper`), Z
    } catch (B) {
        return pY(A, `Error getting headers from headersHelper: ${B instanceof Error?B.message:String(B)}`), t(Error(`Error getting MCP headers from headersHelper for server '${A}': ${B instanceof Error?B.message:String(B)}`)), null
    }
}
