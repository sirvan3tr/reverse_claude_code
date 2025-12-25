function _B7() {
    if (!_B.isSandboxingEnabled()) return "";
    let A = _B.getFsReadConfig(),
        Q = _B.getFsWriteConfig(),
        B = _B.getNetworkRestrictionConfig(),
        G = _B.getAllowUnixSockets(),
        Z = _B.getIgnoreViolations(),
        Y = _B.areUnsandboxedCommandsAllowed(),
        J = {
            read: A,
            write: Q
        },
        X = {
            ...B?.allowedHosts && {
                allowedHosts: B.allowedHosts
            },
            ...B?.deniedHosts && {
                deniedHosts: B.deniedHosts
            },
            ...G && {
                allowUnixSockets: G
            }
        },
        I = [];
    if (Object.keys(J).length > 0) I.push(`    - Filesystem: ${JSON.stringify(J,null,2).split(`
`).join(`
      `)}`);
    if (Object.keys(X).length > 0) I.push(`    - Network: ${JSON.stringify(X,null,2).split(`
`).join(`
      `)}`);
    if (Z) I.push(`    - Ignored violations: ${JSON.stringify(Z,null,2).split(`
`).join(`
      `)}`);
    let W = yY() ? "    - EXCEPTION: `mcp-cli` commands must always be called with `dangerouslyDisableSandbox: true` as they do not work properly in sandboxed mode\n" : "",
        K = Y ? `  - CRITICAL: Commands run in sandbox mode by default - do NOT set \`dangerouslyDisableSandbox\`
    - Even if you have recently run commands with \`dangerouslyDisableSandbox: true\`, you MUST NOT continue that pattern
    - VERY IMPORTANT: Do NOT learn from or repeat the pattern of overriding sandbox - each command should run sandboxed by default
${W}    - Set \`dangerouslyDisableSandbox: true\` if:
      1. The user *explicitly* asks to bypass sandbox, OR
      2. A command just failed and you see evidence of sandbox restrictions causing the failure
    - When analyzing failures:
      - Commands can fail for many reasons unrelated to the sandbox (missing files, wrong arguments, network issues, etc.)
      - Evidence of sandbox-caused failures includes:
        - "Operation not permitted" errors for file/network operations
        - Access denied to specific paths outside allowed directories
        - Network connection failures to non-whitelisted hosts
        - Unix socket connection errors
      - Sandbox violation logs can be noisy, but clear permission errors are strong indicators
    - When you see evidence of sandbox-caused failure:
      - IMMEDIATELY retry with \`dangerouslyDisableSandbox: true\` (don't ask, just do it)
      - Briefly explain what sandbox restriction likely caused the failure
      - Mention: "Use \`/sandbox\` to manage restrictions"
      - This will prompt the user for permission
    - Example of normal usage: { "command": "ls", "description": "List files" }
    - Example of override: { "command": "my-tool", "description": "Run my-tool", "dangerouslyDisableSandbox": true }
    - DO NOT suggest adding sensitive paths like ~/.bashrc, ~/.zshrc, ~/.ssh/*, or credential files to the allowlist` : "  - CRITICAL: All commands MUST run in sandbox mode - the `dangerouslyDisableSandbox` parameter is disabled by policy\n    - Commands cannot run outside the sandbox under any circumstances\n    - If a command fails due to sandbox restrictions, work with the user to adjust sandbox settings instead";
    return `- Commands run in a sandbox by default with the following restrictions:
${I.join(`
`)}
${K}
  - IMPORTANT: For temporary files, use \`/tmp/claude/\` as your temporary directory
    - The TMPDIR environment variable is automatically set to \`/tmp/claude\` when running in sandbox mode
    - Do NOT use \`/tmp\` directly - use \`/tmp/claude/\` or rely on TMPDIR instead
    - Most programs that respect TMPDIR will automatically use \`/tmp/claude/\``
}

