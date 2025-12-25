var aBA = O(() => {
    o2();
    C31();
    bN();
    c02();
    qX();
    Kz();
    t02();
    WA5 = m.record(m.coerce.string()), KA5 = m.object({
        allow: m.array($31).optional().describe("List of permission rules for allowed operations"),
        deny: m.array($31).optional().describe("List of permission rules for denied operations"),
        ask: m.array($31).optional().describe("List of permission rules that should always prompt for confirmation"),
        defaultMode: m.enum(CT).optional().describe("Default permission mode when Claude Code needs access"),
        disableBypassPermissionsMode: m.enum(["disable"]).optional().describe("Disable the ability to bypass permission prompts"),
        additionalDirectories: m.array(m.string()).optional().describe("Additional directories to include in the permission scope")
    }).passthrough(), VA5 = m.object({
        type: m.literal("command").describe("Bash command hook type"),
        command: m.string().describe("Shell command to execute"),
        timeout: m.number().positive().optional().describe("Timeout in seconds for this specific command"),
        statusMessage: m.string().optional().describe("Custom status message to display in spinner while hook runs")
    }), HA5 = m.object({
        type: m.literal("prompt").describe("LLM prompt hook type"),
        prompt: m.string().describe("Prompt to evaluate with LLM. Use $ARGUMENTS placeholder for hook input JSON."),
        timeout: m.number().positive().optional().describe("Timeout in seconds for this specific prompt evaluation"),
        model: m.string().optional().describe('Model to use for this prompt hook (e.g., "claude-sonnet-4-5-20250929"). If not specified, uses the default small fast model.'),
        statusMessage: m.string().optional().describe("Custom status message to display in spinner while hook runs")
    }), DA5 = m.object({
        type: m.literal("agent").describe("Agentic verifier hook type"),
        prompt: m.string().transform((A) => (Q) => A).describe('Prompt describing what to verify (e.g. "Verify that unit tests ran and passed."). Use $ARGUMENTS placeholder for hook input JSON.'),
        timeout: m.number().positive().optional().describe("Timeout in seconds for agent execution (default 60)"),
        model: m.string().optional().describe('Model to use for this agent hook (e.g., "claude-sonnet-4-5-20250929"). If not specified, uses Haiku.'),
        statusMessage: m.string().optional().describe("Custom status message to display in spinner while hook runs")
    }), FA5 = m.discriminatedUnion("type", [VA5, HA5, DA5]), EA5 = m.object({
        matcher: m.string().optional().describe('String pattern to match (e.g. tool names like "Write")'),
        hooks: m.array(FA5).describe("List of hooks to execute when the matcher matches")
    }), xTA = m.record(m.enum($WA), m.array(EA5)), zA5 = m.object({
        source: vTA.describe("Where to fetch the marketplace from"),
        installLocation: m.string().optional().describe("Local cache path where marketplace manifest is stored (auto-generated if not provided)")
    }), CA5 = m.object({
        serverName: m.string().regex(/^[a-zA-Z0-9_-]+$/, "Server name can only contain letters, numbers, hyphens, and underscores").optional().describe("Name of the MCP server that users are allowed to configure"),
        serverCommand: m.array(m.string()).min(1, "Server command must have at least one element (the command)").optional().describe("Command array [command, ...args] to match exactly for allowed stdio servers"),
        serverUrl: m.string().optional().describe('URL pattern with wildcard support (e.g., "https://*.example.com/*") for allowed remote MCP servers')
    }).refine((A) => {
        return [A.serverName !== void 0, A.serverCommand !== void 0, A.serverUrl !== void 0].filter(Boolean).length === 1
    }, {
        message: 'Entry must have exactly one of "serverName", "serverCommand", or "serverUrl"'
    }), $A5 = m.object({
        serverName: m.string().regex(/^[a-zA-Z0-9_-]+$/, "Server name can only contain letters, numbers, hyphens, and underscores").optional().describe("Name of the MCP server that is explicitly blocked"),
        serverCommand: m.array(m.string()).min(1, "Server command must have at least one element (the command)").optional().describe("Command array [command, ...args] to match exactly for blocked stdio servers"),
        serverUrl: m.string().optional().describe('URL pattern with wildcard support (e.g., "https://*.example.com/*") for blocked remote MCP servers')
    }).refine((A) => {
        return [A.serverName !== void 0, A.serverCommand !== void 0, A.serverUrl !== void 0].filter(Boolean).length === 1
    }, {
        message: 'Entry must have exactly one of "serverName", "serverCommand", or "serverUrl"'
    }), Hm = m.object({
        $schema: m.literal(bFB).optional().describe("JSON Schema reference for Claude Code settings"),
        apiKeyHelper: m.string().optional().describe("Path to a script that outputs authentication values"),
        awsCredentialExport: m.string().optional().describe("Path to a script that exports AWS credentials"),
        awsAuthRefresh: m.string().optional().describe("Path to a script that refreshes AWS authentication"),
        fileSuggestion: m.object({
            type: m.literal("command"),
            command: m.string()
        }).optional().describe("Custom file suggestion configuration for @ mentions"),
        cleanupPeriodDays: m.number().nonnegative().int().optional().describe("Number of days to retain chat transcripts (0 to disable cleanup)"),
        env: WA5.optional().describe("Environment variables to set for Claude Code sessions"),
        attribution: m.object({
            commit: m.string().optional().describe("Attribution text for git commits, including any trailers. Empty string hides attribution."),
            pr: m.string().optional().describe("Attribution text for pull request descriptions. Empty string hides attribution.")
        }).optional().describe("Customize attribution text for commits and PRs. Each field defaults to the standard Claude Code attribution if not set."),
        includeCoAuthoredBy: m.boolean().optional().describe("Deprecated: Use attribution instead. Whether to include Claude's co-authored by attribution in commits and PRs (defaults to true)"),
        permissions: KA5.optional().describe("Tool usage permissions configuration"),
        model: m.string().optional().describe("Override the default model used by Claude Code"),
        enableAllProjectMcpServers: m.boolean().optional().describe("Whether to automatically approve all MCP servers in the project"),
        enabledMcpjsonServers: m.array(m.string()).optional().describe("List of approved MCP servers from .mcp.json"),
        disabledMcpjsonServers: m.array(m.string()).optional().describe("List of rejected MCP servers from .mcp.json"),
        allowedMcpServers: m.array(CA5).optional().describe("Enterprise allowlist of MCP servers that can be used. Applies to all scopes including enterprise servers from managed-mcp.json. If undefined, all servers are allowed. If empty array, no servers are allowed. Denylist takes precedence - if a server is on both lists, it is denied."),
        deniedMcpServers: m.array($A5).optional().describe("Enterprise denylist of MCP servers that are explicitly blocked. If a server is on the denylist, it will be blocked across all scopes including enterprise. Denylist takes precedence over allowlist - if a server is on both lists, it is denied."),
        hooks: xTA.optional().describe("Custom commands to run before/after tool executions"),
        disableAllHooks: m.boolean().optional().describe("Disable all hooks and statusLine execution"),
        allowManagedHooksOnly: m.boolean().optional().describe("When true (and set in managed settings), only hooks from managed settings run. User, project, and local hooks are ignored."),
        statusLine: m.object({
            type: m.literal("command"),
            command: m.string(),
            padding: m.number().optional()
        }).optional().describe("Custom status line display configuration"),
        enabledPlugins: m.record(m.union([m.array(m.string()), m.boolean(), m.undefined()])).optional().describe('Enabled plugins using plugin-id@marketplace-id format. Example: { "formatter@anthropic-tools": true }. Also supports extended format with version constraints.'),
        extraKnownMarketplaces: m.record(m.string(), zA5).optional().describe("Additional marketplaces to make available for this repository. Typically used in repository .claude/settings.json to ensure team members have required plugin sources."),
        skippedMarketplaces: m.array(m.string()).optional().describe("List of marketplace names the user has chosen not to install when prompted"),
        skippedPlugins: m.array(m.string()).optional().describe("List of plugin IDs (plugin@marketplace format) the user has chosen not to install when prompted"),
        strictKnownMarketplaces: m.array(vTA).optional().describe("Enterprise strict list of allowed marketplace sources. When set in managed settings, ONLY these exact sources can be added as marketplaces. The check happens BEFORE downloading, so blocked sources never touch the filesystem."),
        blockedMarketplaces: m.array(vTA).optional().describe("Enterprise blocklist of marketplace sources. When set in managed settings, these exact sources are blocked from being added as marketplaces. The check happens BEFORE downloading, so blocked sources never touch the filesystem."),
        forceLoginMethod: m.enum(["claudeai", "console"]).optional().describe('Force a specific login method: "claudeai" for Claude Pro/Max, "console" for Console billing'),
        forceLoginOrgUUID: m.string().optional().describe("Organization UUID to use for OAuth login"),
        otelHeadersHelper: m.string().optional().describe("Path to a script that outputs OpenTelemetry headers"),
        outputStyle: m.string().optional().describe("Controls the output style for assistant responses"),
        skipWebFetchPreflight: m.boolean().optional().describe("Skip the WebFetch blocklist check for enterprise environments with restrictive security policies"),
        sandbox: s02.optional(),
        spinnerTipsEnabled: m.boolean().optional().describe("Whether to show tips in the spinner"),
        syntaxHighlightingDisabled: m.boolean().optional().describe("Whether to disable syntax highlighting in diffs"),
        alwaysThinkingEnabled: m.boolean().optional().describe("When false, thinking is disabled. When absent or true, thinking is enabled automatically for supported models."),
        promptSuggestionEnabled: m.boolean().optional().describe("When false, prompt suggestions are disabled. When absent or true, prompt suggestions are enabled."),
        agent: m.string().optional().describe("Name of an agent (built-in or custom) to use for the main thread. Applies the agent's system prompt, tool restrictions, and model."),
        companyAnnouncements: m.array(m.string()).optional().describe("Company announcements to display at startup (one will be randomly selected if multiple are provided)"),
        pluginConfigs: m.record(m.string(), m.object({
            mcpServers: m.record(m.string(), m.record(m.string(), m.union([m.string(), m.number(), m.boolean(), m.array(m.string())]))).optional().describe("User configuration values for MCP servers keyed by server name")
        })).optional().describe("Per-plugin configuration including MCP server user configs, keyed by plugin ID (plugin@marketplace format)"),
        remote: m.object({
            defaultEnvironmentId: m.string().optional().describe("Default environment ID to use for remote sessions")
        }).optional().describe("Remote session configuration"),
        autoUpdatesChannel: m.enum(["latest", "stable"]).optional().describe("Release channel for auto-updates (latest or stable)"),
        minimumVersion: m.string().optional().describe("Minimum version to stay on - prevents downgrades when switching to stable channel")
    }).passthrough()
});
