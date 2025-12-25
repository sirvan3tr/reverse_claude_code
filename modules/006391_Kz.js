var Kz = O(() => {
    o2();
    aBA();
    CWA();
    iBA = new Set(["claude-code-marketplace", "claude-code-plugins", "claude-plugins-official", "anthropic-marketplace", "anthropic-plugins", "agent-skills", "life-sciences"]);
    pe3 = /(?:official[^a-z0-9]*(anthropic|claude)|(?:anthropic|claude)[^a-z0-9]*official|^(?:anthropic|claude)[^a-z0-9]*(marketplace|plugins|official))/i, ce3 = /[^\u0020-\u007E]/;
    Vm = m.string().startsWith("./"), UWA = Vm.endsWith(".json"), l02 = m.union([Vm.refine((A) => A.endsWith(".mcpb") || A.endsWith(".dxt"), {
        message: "MCPB file path must end with .mcpb or .dxt"
    }).describe("Path to MCPB file relative to plugin root"), m.string().url().refine((A) => A.endsWith(".mcpb") || A.endsWith(".dxt"), {
        message: "MCPB URL must end with .mcpb or .dxt"
    }).describe("URL to MCPB file")]), p50 = Vm.endsWith(".md"), c50 = m.union([p50, Vm]), a02 = m.object({
        name: m.string().min(1, "Author name cannot be empty").describe("Display name of the plugin author or organization"),
        email: m.string().optional().describe("Contact email for support or feedback"),
        url: m.string().optional().describe("Website, GitHub profile, or organization URL")
    }), ie3 = m.object({
        name: m.string().min(1, "Plugin name cannot be empty").refine((A) => !A.includes(" "), {
            message: 'Plugin name cannot contain spaces. Use kebab-case (e.g., "my-plugin")'
        }).describe("Unique identifier for the plugin, used for namespacing (prefer kebab-case)"),
        version: m.string().optional().describe("Semantic version (e.g., 1.2.3) following semver.org specification"),
        description: m.string().optional().describe("Brief, user-facing explanation of what the plugin provides"),
        author: a02.optional().describe("Information about the plugin creator or maintainer"),
        homepage: m.string().url().optional().describe("Plugin homepage or documentation URL"),
        repository: m.string().optional().describe("Source code repository URL"),
        license: m.string().optional().describe("SPDX license identifier (e.g., MIT, Apache-2.0)"),
        keywords: m.array(m.string()).optional().describe("Tags for plugin discovery and categorization")
    }), o02 = m.object({
        description: m.string().optional().describe("Brief, user-facing explanation of what these hooks provide"),
        hooks: m.lazy(() => xTA).describe("The hooks provided by the plugin, in the same format as the one used for settings")
    }), ne3 = m.object({
        hooks: m.union([UWA.describe("Path to file with additional hooks (in addition to those in hooks/hooks.json, if it exists), relative to the plugin root"), m.lazy(() => xTA).describe("Additional hooks (in addition to those in hooks/hooks.json, if it exists)"), m.array(m.union([UWA.describe("Path to file with additional hooks (in addition to those in hooks/hooks.json, if it exists), relative to the plugin root"), m.lazy(() => xTA).describe("Additional hooks (in addition to those in hooks/hooks.json, if it exists)")]))])
    }), ae3 = m.object({
        source: c50.optional().describe("Path to command markdown file, relative to plugin root"),
        content: m.string().optional().describe("Inline markdown content for the command"),
        description: m.string().optional().describe("Command description override"),
        argumentHint: m.string().optional().describe('Hint for command arguments (e.g., "[file]")'),
        model: m.string().optional().describe("Default model for this command"),
        allowedTools: m.array(m.string()).optional().describe("Tools allowed when command runs")
    }).refine((A) => A.source && !A.content || !A.source && A.content, {
        message: 'Command must have either "source" (file path) or "content" (inline markdown), but not both'
    }), oe3 = m.object({
        commands: m.union([c50.describe("Path to additional command file or skill directory (in addition to those in the commands/ directory, if it exists), relative to the plugin root"), m.array(c50.describe("Path to additional command file or skill directory (in addition to those in the commands/ directory, if it exists), relative to the plugin root")).describe("List of paths to additional command files or skill directories"), m.record(m.string(), ae3).describe('Object mapping of command names to their metadata and source files. Command name becomes the slash command name (e.g., "about" → "/plugin:about")')])
    }), re3 = m.object({
        agents: m.union([p50.describe("Path to additional agent file (in addition to those in the agents/ directory, if it exists), relative to the plugin root"), m.array(p50.describe("Path to additional agent file (in addition to those in the agents/ directory, if it exists), relative to the plugin root")).describe("List of paths to additional agent files")])
    }), se3 = m.object({
        skills: m.union([Vm.describe("Path to additional skill directory (in addition to those in the skills/ directory, if it exists), relative to the plugin root"), m.array(Vm.describe("Path to additional skill directory (in addition to those in the skills/ directory, if it exists), relative to the plugin root")).describe("List of paths to additional skill directories")])
    }), te3 = m.object({
        outputStyles: m.union([Vm.describe("Path to additional output styles directory or file (in addition to those in the output-styles/ directory, if it exists), relative to the plugin root"), m.array(Vm.describe("Path to additional output styles directory or file (in addition to those in the output-styles/ directory, if it exists), relative to the plugin root")).describe("List of paths to additional output styles directories or files")])
    }), ee3 = m.object({
        mcpServers: m.union([UWA.describe("MCP servers to include in the plugin (in addition to those in the .mcp.json file, if it exists)"), l02.describe("Path or URL to MCPB file containing MCP server configuration"), m.record(m.string(), ba).describe("MCP server configurations keyed by server name"), m.array(m.union([UWA.describe("Path to MCP servers configuration file"), l02.describe("Path or URL to MCPB file"), m.record(m.string(), ba).describe("Inline MCP server configurations")])).describe("Array of MCP server configurations (paths, MCPB files, or inline definitions)")])
    }), i02 = m.string().min(1), AA5 = m.string().min(2).refine((A) => A.startsWith("."), {
        message: 'File extensions must start with dot (e.g., ".ts", not "ts")'
    }), wWA = m.strictObject({
        command: m.string().min(1).refine((A) => {
            if (A.includes(" ") && !A.startsWith("/")) return !1;
            return !0
        }, {
            message: "Command should not contain spaces. Use args array for arguments."
        }).describe('Command to execute the LSP server (e.g., "typescript-language-server")'),
        args: m.array(i02).optional().describe("Command-line arguments to pass to the server"),
        extensionToLanguage: m.record(AA5, i02).refine((A) => Object.keys(A).length > 0, {
            message: "extensionToLanguage must have at least one mapping"
        }).describe("Mapping from file extension to LSP language ID. File extensions and languages are derived from this mapping."),
        transport: m.enum(["stdio", "socket"]).default("stdio").describe("Communication transport mechanism"),
        env: m.record(m.string(), m.string()).optional().describe("Environment variables to set when starting the server"),
        initializationOptions: m.unknown().optional().describe("Initialization options passed to the server during initialization"),
        settings: m.unknown().optional().describe("Settings passed to the server via workspace/didChangeConfiguration"),
        workspaceFolder: m.string().optional().describe("Workspace folder path to use for the server"),
        startupTimeout: m.number().int().positive().optional().describe("Maximum time to wait for server startup (milliseconds)"),
        shutdownTimeout: m.number().int().positive().optional().describe("Maximum time to wait for graceful shutdown (milliseconds)"),
        restartOnCrash: m.boolean().optional().describe("Whether to restart the server if it crashes"),
        maxRestarts: m.number().int().nonnegative().optional().describe("Maximum number of restart attempts before giving up")
    }), QA5 = m.object({
        lspServers: m.union([UWA.describe("Path to .lsp.json configuration file relative to plugin root"), m.record(m.string(), wWA).describe("LSP server configurations keyed by server name"), m.array(m.union([UWA.describe("Path to LSP configuration file"), m.record(m.string(), wWA).describe("Inline LSP server configurations")])).describe("Array of LSP server configurations (paths or inline definitions)")])
    }), nBA = m.object({
        ...ie3.shape,
        ...ne3.partial().shape,
        ...oe3.partial().shape,
        ...re3.partial().shape,
        ...se3.partial().shape,
        ...te3.partial().shape,
        ...ee3.partial().shape,
        ...QA5.partial().shape
    }).strict(), r02 = m.string().refine((A) => !A.includes("..") && !A.includes("//"), "Package name cannot contain path traversal patterns").refine((A) => {
        let Q = /^@[a-z0-9][a-z0-9-._]*\/[a-z0-9][a-z0-9-._]*$/,
            B = /^[a-z0-9][a-z0-9-._]*$/;
        return Q.test(A) || B.test(A)
    }, "Invalid npm package name format"), vTA = m.discriminatedUnion("source", [m.object({
        source: m.literal("url"),
        url: m.string().url().describe("Direct URL to marketplace.json file"),
        headers: m.record(m.string(), m.string()).optional().describe("Custom HTTP headers (e.g., for authentication)")
    }), m.object({
        source: m.literal("github"),
        repo: m.string().describe("GitHub repository in owner/repo format"),
        ref: m.string().optional().describe('Git branch or tag to use (e.g., "main", "v1.0.0"). Defaults to repository default branch.'),
        path: m.string().optional().describe("Path to marketplace.json within repo (defaults to .claude-plugin/marketplace.json)")
    }), m.object({
        source: m.literal("git"),
        url: m.string().endsWith(".git").describe("Full git repository URL"),
        ref: m.string().optional().describe('Git branch or tag to use (e.g., "main", "v1.0.0"). Defaults to repository default branch.'),
        path: m.string().optional().describe("Path to marketplace.json within repo (defaults to .claude-plugin/marketplace.json)")
    }), m.object({
        source: m.literal("npm"),
        package: r02.describe("NPM package containing marketplace.json")
    }), m.object({
        source: m.literal("file"),
        path: m.string().describe("Local file path to marketplace.json")
    }), m.object({
        source: m.literal("directory"),
        path: m.string().describe("Local directory containing .claude-plugin/marketplace.json")
    })]), BA5 = m.union([Vm.describe("Path to the plugin root, relative to the marketplace directory"), m.object({
        source: m.literal("npm"),
        package: r02.or(m.string()).describe("Package name (or url, or local path, or anything else that can be passed to `npm` as a package)"),
        version: m.string().optional().describe("Specific version or version range (e.g., ^1.0.0, ~2.1.0)"),
        registry: m.string().url().optional().describe("Custom NPM registry URL (defaults to using system default, likely npmjs.org)")
    }).describe("NPM package as plugin source"), m.object({
        source: m.literal("pip"),
        package: m.string().describe("Python package name as it appears on PyPI"),
        version: m.string().optional().describe("Version specifier (e.g., ==1.0.0, >=2.0.0, <3.0.0)"),
        registry: m.string().url().optional().describe("Custom PyPI registry URL (defaults to using system default, likely pypi.org)")
    }).describe("Python package as plugin source"), m.object({
        source: m.literal("url"),
        url: m.string().endsWith(".git").describe("Full git repository URL (https:// or git@)"),
        ref: m.string().optional().describe('Git branch or tag to use (e.g., "main", "v1.0.0"). Defaults to repository default branch.')
    }), m.object({
        source: m.literal("github"),
        repo: m.string().describe("GitHub repository in owner/repo format"),
        ref: m.string().optional().describe('Git branch or tag to use (e.g., "main", "v1.0.0"). Defaults to repository default branch.')
    })]);
    GA5 = nBA.partial().extend({
        name: m.string().min(1, "Plugin name cannot be empty").refine((A) => !A.includes(" "), {
            message: 'Plugin name cannot contain spaces. Use kebab-case (e.g., "my-plugin")'
        }).describe("Unique identifier matching the plugin name"),
        source: BA5.describe("Where to fetch the plugin from"),
        category: m.string().optional().describe('Category for organizing plugins (e.g., "productivity", "development")'),
        tags: m.array(m.string()).optional().describe("Tags for searchability and discovery"),
        strict: m.boolean().optional().default(!0).describe("Require the plugin manifest to be present in the plugin folder. If false, the marketplace entry provides the manifest.")
    }).strict(), qWA = m.object({
        name: m.string().min(1, "Marketplace must have a name").refine((A) => !A.includes(" "), {
            message: 'Marketplace name cannot contain spaces. Use kebab-case (e.g., "my-marketplace")'
        }).refine((A) => !le3(A), {
            message: 'Marketplace name cannot impersonate official Anthropic/Claude marketplaces. Names containing "official", "anthropic", or "claude" in official-sounding combinations are reserved.'
        }),
        owner: a02.describe("Marketplace maintainer or curator information"),
        plugins: m.array(GA5).describe("Collection of available plugins in this marketplace"),
        metadata: m.object({
            pluginRoot: m.string().optional().describe("Base path for relative plugin sources"),
            version: m.string().optional().describe("Marketplace version"),
            description: m.string().optional().describe("Marketplace description")
        }).optional().describe("Optional marketplace metadata")
    }), lBA = m.string().regex(/^[a-z0-9][-a-z0-9._]*@[a-z0-9][-a-z0-9._]*$/i, "Plugin ID must be in format: plugin@marketplace"), _4Z = m.union([lBA, m.object({
        id: lBA.describe('Plugin identifier (e.g., "formatter@tools")'),
        version: m.string().optional().describe('Version constraint (e.g., "^2.0.0")'),
        required: m.boolean().optional().describe("If true, cannot be disabled"),
        config: m.record(m.unknown()).optional().describe("Plugin-specific configuration")
    })]), ZA5 = m.object({
        version: m.string().describe("Currently installed version"),
        installedAt: m.string().describe("ISO 8601 timestamp of installation"),
        lastUpdated: m.string().optional().describe("ISO 8601 timestamp of last update"),
        installPath: m.string().describe("Absolute path to the installed plugin directory"),
        gitCommitSha: m.string().optional().describe("Git commit SHA for git-based plugins (for version tracking)"),
        isLocal: m.boolean().optional().describe("True if plugin is local (in marketplace directory). Local plugins should not be deleted on uninstall.")
    }), kTA = m.object({
        version: m.literal(1).describe("Schema version 1"),
        plugins: m.record(lBA, ZA5).describe("Map of plugin IDs to their installation metadata")
    }), YA5 = m.enum(["managed", "user", "project", "local"]), JA5 = m.object({
        scope: YA5.describe("Installation scope"),
        projectPath: m.string().optional().describe("Project path (required for project/local scopes)"),
        installPath: m.string().describe("Absolute path to the versioned plugin directory"),
        version: m.string().optional().describe("Currently installed version"),
        installedAt: m.string().optional().describe("ISO 8601 timestamp of installation"),
        lastUpdated: m.string().optional().describe("ISO 8601 timestamp of last update"),
        gitCommitSha: m.string().optional().describe("Git commit SHA for git-based plugins"),
        isLocal: m.boolean().optional().describe("True if plugin is in marketplace directory")
    }), bTA = m.object({
        version: m.literal(2).describe("Schema version 2"),
        plugins: m.record(lBA, m.array(JA5)).describe("Map of plugin IDs to arrays of installation entries")
    }), j4Z = m.union([kTA, bTA]), XA5 = m.object({
        source: vTA.describe("Where to fetch the marketplace from"),
        installLocation: m.string().describe("Local cache path where marketplace manifest is stored"),
        lastUpdated: m.string().describe("ISO 8601 timestamp of last marketplace refresh"),
        autoUpdate: m.boolean().optional().describe("Whether to automatically update this marketplace and its installed plugins on startup")
    }), l50 = m.record(m.string(), XA5)
});
