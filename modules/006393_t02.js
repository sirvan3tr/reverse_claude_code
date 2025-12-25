var t02 = O(() => {
    o2();
    IA5 = m.object({
        allowedDomains: m.array(m.string()).optional(),
        allowUnixSockets: m.array(m.string()).optional(),
        allowAllUnixSockets: m.boolean().optional(),
        allowLocalBinding: m.boolean().optional(),
        httpProxyPort: m.number().optional(),
        socksProxyPort: m.number().optional()
    }).optional(), s02 = m.object({
        enabled: m.boolean().optional(),
        autoAllowBashIfSandboxed: m.boolean().optional(),
        allowUnsandboxedCommands: m.boolean().optional().describe("Allow commands to run outside the sandbox via the dangerouslyDisableSandbox parameter. When false, the dangerouslyDisableSandbox parameter is completely ignored and all commands must run sandboxed. Default: true."),
        network: IA5,
        ignoreViolations: m.record(m.string(), m.array(m.string())).optional(),
        enableWeakerNestedSandbox: m.boolean().optional(),
        excludedCommands: m.array(m.string()).optional(),
        ripgrep: m.object({
            command: m.string(),
            args: m.array(m.string()).optional()
        }).optional().describe("Custom ripgrep configuration for bundled ripgrep support")
    }).passthrough()
});

