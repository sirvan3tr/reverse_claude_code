function PR(A) {
    switch (A.type) {
        case "generic-error":
            return A.error;
        case "path-not-found":
            return `Path not found: ${A.path} (${A.component})`;
        case "git-auth-failed":
            return `Git authentication failed (${A.authType}): ${A.gitUrl}`;
        case "git-timeout":
            return `Git ${A.operation} timeout: ${A.gitUrl}`;
        case "network-error":
            return `Network error: ${A.url}${A.details?` - ${A.details}`:""}`;
        case "manifest-parse-error":
            return `Manifest parse error: ${A.parseError}`;
        case "manifest-validation-error":
            return `Manifest validation failed: ${A.validationErrors.join(", ")}`;
        case "plugin-not-found":
            return `Plugin ${A.pluginId} not found in marketplace ${A.marketplace}`;
        case "marketplace-not-found":
            return `Marketplace ${A.marketplace} not found`;
        case "marketplace-load-failed":
            return `Marketplace ${A.marketplace} failed to load: ${A.reason}`;
        case "repository-scan-failed":
            return `Repository scan failed: ${A.reason}`;
        case "mcp-config-invalid":
            return `MCP server ${A.serverName} invalid: ${A.validationError}`;
        case "hook-load-failed":
            return `Hook load failed: ${A.reason}`;
        case "component-load-failed":
            return `${A.component} load failed from ${A.path}: ${A.reason}`;
        case "mcpb-download-failed":
            return `Failed to download MCPB from ${A.url}: ${A.reason}`;
        case "mcpb-extract-failed":
            return `Failed to extract MCPB ${A.mcpbPath}: ${A.reason}`;
        case "mcpb-invalid-manifest":
            return `MCPB manifest invalid at ${A.mcpbPath}: ${A.validationError}`;
        case "lsp-config-invalid":
            return `Plugin "${A.plugin}" has invalid LSP server config for "${A.serverName}": ${A.validationError}`;
        case "lsp-server-start-failed":
            return `Plugin "${A.plugin}" failed to start LSP server "${A.serverName}": ${A.reason}`;
        case "lsp-server-crashed":
            if (A.signal) return `Plugin "${A.plugin}" LSP server "${A.serverName}" crashed with signal ${A.signal}`;
            return `Plugin "${A.plugin}" LSP server "${A.serverName}" crashed with exit code ${A.exitCode??"unknown"}`;
        case "lsp-request-timeout":
            return `Plugin "${A.plugin}" LSP server "${A.serverName}" timed out on ${A.method} request after ${A.timeoutMs}ms`;
        case "lsp-request-failed":
            return `Plugin "${A.plugin}" LSP server "${A.serverName}" ${A.method} request failed: ${A.error}`;
        case "marketplace-blocked-by-policy":
            if (A.blockedByBlocklist) return `Marketplace '${A.marketplace}' is blocked by enterprise policy`;
            return `Marketplace '${A.marketplace}' is not in the allowed marketplace list`
    }
}
