function bG7(A) {
    switch (A.type) {
        case "path-not-found":
            return `${A.component} path not found: ${A.path}`;
        case "git-auth-failed":
            return `Git ${A.authType.toUpperCase()} authentication failed for ${A.gitUrl}`;
        case "git-timeout":
            return `Git ${A.operation} timed out for ${A.gitUrl}`;
        case "network-error":
            return `Network error accessing ${A.url}${A.details?`: ${A.details}`:""}`;
        case "manifest-parse-error":
            return `Failed to parse manifest at ${A.manifestPath}: ${A.parseError}`;
        case "manifest-validation-error":
            return `Invalid manifest at ${A.manifestPath}: ${A.validationErrors.join(", ")}`;
        case "plugin-not-found":
            return `Plugin '${A.pluginId}' not found in marketplace '${A.marketplace}'`;
        case "marketplace-not-found":
            return `Marketplace '${A.marketplace}' not found`;
        case "marketplace-load-failed":
            return `Failed to load marketplace '${A.marketplace}': ${A.reason}`;
        case "repository-scan-failed":
            return `Failed to scan repository at ${A.repositoryPath}: ${A.reason}`;
        case "mcp-config-invalid":
            return `Invalid MCP server config for '${A.serverName}': ${A.validationError}`;
        case "hook-load-failed":
            return `Failed to load hooks from ${A.hookPath}: ${A.reason}`;
        case "component-load-failed":
            return `Failed to load ${A.component} from ${A.path}: ${A.reason}`;
        case "mcpb-download-failed":
            return `Failed to download MCPB from ${A.url}: ${A.reason}`;
        case "mcpb-extract-failed":
            return `Failed to extract MCPB ${A.mcpbPath}: ${A.reason}`;
        case "mcpb-invalid-manifest":
            return `MCPB manifest invalid at ${A.mcpbPath}: ${A.validationError}`;
        case "marketplace-blocked-by-policy":
            return A.blockedByBlocklist ? `Marketplace '${A.marketplace}' is blocked by enterprise policy` : `Marketplace '${A.marketplace}' is not in the allowed marketplace list`;
        case "generic-error":
            return A.error;
        default:
            return "Unknown error"
    }
}

