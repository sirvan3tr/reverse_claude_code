var BzB = O(() => {
    o2();
    rEB = m.string().refine((A) => {
        if (A.includes("://") || A.includes("/") || A.includes(":")) return !1;
        if (A === "localhost") return !0;
        if (A.startsWith("*.")) {
            let Q = A.slice(2);
            if (!Q.includes(".") || Q.startsWith(".") || Q.endsWith(".")) return !1;
            let B = Q.split(".");
            return B.length >= 2 && B.every((G) => G.length > 0)
        }
        if (A.includes("*")) return !1;
        return A.includes(".") && !A.startsWith(".") && !A.endsWith(".")
    }, {
        message: 'Invalid domain pattern. Must be a valid domain (e.g., "example.com") or wildcard (e.g., "*.example.com"). Overly broad patterns like "*.com" or "*" are not allowed for security reasons.'
    }), zn1 = m.string().min(1, "Path cannot be empty"), sEB = m.object({
        allowedDomains: m.array(rEB).describe('List of allowed domains (e.g., ["github.com", "*.npmjs.org"])'),
        deniedDomains: m.array(rEB).describe("List of denied domains"),
        allowUnixSockets: m.array(m.string()).optional().describe("Unix socket paths that are allowed (macOS only)"),
        allowAllUnixSockets: m.boolean().optional().describe("Allow ALL Unix sockets (Linux only - disables Unix socket blocking)"),
        allowLocalBinding: m.boolean().optional().describe("Whether to allow binding to local ports (default: false)"),
        httpProxyPort: m.number().int().min(1).max(65535).optional().describe("Port of an external HTTP proxy to use instead of starting a local one. When provided, the library will skip starting its own HTTP proxy and use this port. The external proxy must handle domain filtering."),
        socksProxyPort: m.number().int().min(1).max(65535).optional().describe("Port of an external SOCKS proxy to use instead of starting a local one. When provided, the library will skip starting its own SOCKS proxy and use this port. The external proxy must handle domain filtering.")
    }), tEB = m.object({
        denyRead: m.array(zn1).describe("Paths denied for reading"),
        allowWrite: m.array(zn1).describe("Paths allowed for writing"),
        denyWrite: m.array(zn1).describe("Paths denied for writing (takes precedence over allowWrite)"),
        allowGitConfig: m.boolean().optional().describe("Allow writes to .git/config files (default: false). Enables git remote URL updates while keeping .git/hooks protected.")
    }), eEB = m.record(m.string(), m.array(m.string())).describe('Map of command patterns to filesystem paths to ignore violations for. Use "*" to match all commands'), AzB = m.object({
        command: m.string().describe('The ripgrep command to execute (e.g., "rg", "claude")'),
        args: m.array(m.string()).optional().describe('Additional arguments to pass before ripgrep args (e.g., ["--ripgrep"])')
    }), QzB = m.object({
        network: sEB.describe("Network restrictions configuration"),
        filesystem: tEB.describe("Filesystem restrictions configuration"),
        ignoreViolations: eEB.optional().describe("Optional configuration for ignoring specific violations"),
        enableWeakerNestedSandbox: m.boolean().optional().describe("Enable weaker nested sandbox mode (for Docker environments)"),
        ripgrep: AzB.optional().describe('Custom ripgrep configuration (default: { command: "rg" })'),
        mandatoryDenySearchDepth: m.number().int().min(1).max(10).optional().describe("Maximum directory depth to search for dangerous files on Linux (default: 3). Higher values provide more protection but slower performance."),
        allowPty: m.boolean().optional().describe("Allow pseudo-terminal (pty) operations (macOS only)")
    })
});
