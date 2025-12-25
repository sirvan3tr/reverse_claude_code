function JI9({
    onComplete: A
}) {
    let [Q] = A2(), B = _B.isSandboxingEnabled(), G = _B.areUnsandboxedCommandsAllowed(), Z = _B.areSandboxSettingsLockedByPolicy(), Y = G ? "open" : "closed", J = sQ("success", Q)("(current)"), X = [{
        label: Y === "open" ? `Allow unsandboxed fallback ${J}` : "Allow unsandboxed fallback",
        value: "open"
    }, {
        label: Y === "closed" ? `Strict sandbox mode ${J}` : "Strict sandbox mode",
        value: "closed"
    }];
    async function I(W) {
        let K = W;
        await _B.setSandboxSettings({
            allowUnsandboxedCommands: K === "open"
        }), A(K === "open" ? "✓ Unsandboxed fallback allowed - commands can run outside sandbox when necessary" : "✓ Strict sandbox mode - all commands must run in sandbox or be excluded via the `excludedCommands` option")
    }
    if (x1((W, K) => {
            if (K.escape) A()
        }), !B) return RD.default.createElement(T, {
        flexDirection: "column",
        paddingY: 1
    }, RD.default.createElement(C, {
        color: "subtle"
    }, "Sandbox is not enabled. Enable sandbox to configure override settings."));
    if (Z) return RD.default.createElement(T, {
        flexDirection: "column",
        paddingY: 1
    }, RD.default.createElement(C, {
        color: "subtle"
    }, "Override settings are managed by a higher-priority configuration and cannot be changed locally."), RD.default.createElement(T, {
        marginTop: 1
    }, RD.default.createElement(C, {
        dimColor: !0
    }, "Current setting:", " ", Y === "closed" ? "Strict sandbox mode" : "Allow unsandboxed fallback")));
    return RD.default.createElement(T, {
        flexDirection: "column",
        paddingY: 1
    }, RD.default.createElement(T, {
        marginBottom: 1
    }, RD.default.createElement(C, {
        bold: !0
    }, "Configure Overrides:")), RD.default.createElement(x0, {
        options: X,
        onChange: I,
        onCancel: () => A()
    }), RD.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1,
        gap: 1
    }, RD.default.createElement(C, {
        dimColor: !0
    }, RD.default.createElement(C, {
        bold: !0,
        dimColor: !0
    }, "Allow unsandboxed fallback:"), " ", "When a command fails due to sandbox restrictions, Claude can retry with dangerouslyDisableSandbox to run outside the sandbox (falling back to default permissions)."), RD.default.createElement(C, {
        dimColor: !0
    }, RD.default.createElement(C, {
        bold: !0,
        dimColor: !0
    }, "Strict sandbox mode:"), " ", "All bash commands invoked by the model must run in the sandbox unless they are explicitly listed in excludedCommands."), RD.default.createElement(C, {
        dimColor: !0
    }, "Learn more:", " ", RD.default.createElement(X9, {
        url: "https://code.claude.com/docs/en/sandboxing#configure-sandboxing"
    }, "code.claude.com/docs/en/sandboxing#configure-sandboxing"))))
}
