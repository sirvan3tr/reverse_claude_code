function kX9(A) {
    switch (A.type) {
        case "path-not-found":
            return "→ Check that the path in your manifest or marketplace config is correct";
        case "git-auth-failed":
            return A.authType === "ssh" ? "→ Configure SSH keys or use HTTPS URL instead" : "→ Configure credentials or use SSH URL instead";
        case "git-timeout":
        case "network-error":
            return "→ Check your internet connection and try again";
        case "manifest-parse-error":
            return "→ Check manifest file syntax in the plugin directory";
        case "manifest-validation-error":
            return "→ Check manifest file follows the required schema";
        case "plugin-not-found":
            return `→ Plugin may not exist in marketplace '${A.marketplace}'`;
        case "marketplace-not-found":
            return A.availableMarketplaces.length > 0 ? `→ Available marketplaces: ${A.availableMarketplaces.join(", ")}` : "→ Add the marketplace first using /plugin marketplace add";
        case "mcp-config-invalid":
            return "→ Check MCP server configuration in .mcp.json or manifest";
        case "hook-load-failed":
            return "→ Check hooks.json file syntax and structure";
        case "component-load-failed":
            return `→ Check ${A.component} directory structure and file permissions`;
        case "mcpb-download-failed":
            return "→ Check your internet connection and URL accessibility";
        case "mcpb-extract-failed":
            return "→ Verify the MCPB file is valid and not corrupted";
        case "mcpb-invalid-manifest":
            return "→ Contact the plugin author about the invalid manifest";
        case "marketplace-blocked-by-policy":
            if (A.blockedByBlocklist) return "→ This marketplace source is explicitly blocked by your administrator";
            return A.allowedSources.length > 0 ? `→ Allowed sources: ${A.allowedSources.join(", ")}` : "→ Contact your administrator to configure allowed marketplace sources";
        case "repository-scan-failed":
        case "marketplace-load-failed":
        case "generic-error":
            return null;
        default:
            return null
    }
}

