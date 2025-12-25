function II9({
    onComplete: A
}) {
    let [Q] = A2(), B = _B.isSandboxingEnabled(), G = _B.isAutoAllowBashIfSandboxedEnabled(), Y = (() => {
        if (!B) return "disabled";
        if (G) return "auto-allow";
        return "regular"
    })(), J = sQ("success", Q)("(current)"), X = [{
        label: Y === "auto-allow" ? `Sandbox BashTool, with auto-allow ${J}` : "Sandbox BashTool, with auto-allow",
        value: "auto-allow"
    }, {
        label: Y === "regular" ? `Sandbox BashTool, with regular permissions ${J}` : "Sandbox BashTool, with regular permissions",
        value: "regular"
    }, {
        label: Y === "disabled" ? `No Sandbox ${J}` : "No Sandbox",
        value: "disabled"
    }];
    async function I(W) {
        switch (W) {
            case "auto-allow":
                await _B.setSandboxSettings({
                    enabled: !0,
                    autoAllowBashIfSandboxed: !0
                }), A("✓ Sandbox enabled with auto-allow for bash commands");
                break;
            case "regular":
                await _B.setSandboxSettings({
                    enabled: !0,
                    autoAllowBashIfSandboxed: !1
                }), A("✓ Sandbox enabled with regular bash permissions");
                break;
            case "disabled":
                await _B.setSandboxSettings({
                    enabled: !1,
                    autoAllowBashIfSandboxed: !1
                }), A("○ Sandbox disabled");
                break
        }
    }
    return x1((W, K) => {
        if (K.escape) A()
    }), rV.default.createElement(T, {
        flexDirection: "column"
    }, rV.default.createElement($8, {
        dividerColor: "permission",
        dividerDimColor: !0
    }), rV.default.createElement(T, {
        marginX: 1
    }, rV.default.createElement(w_, {
        title: "Sandbox:",
        color: "permission",
        defaultTab: "Mode"
    }, rV.default.createElement(fX, {
        key: "mode",
        title: "Mode"
    }, rV.default.createElement(T, {
        flexDirection: "column",
        paddingY: 1
    }, rV.default.createElement(T, {
        marginBottom: 1
    }, rV.default.createElement(C, {
        bold: !0
    }, "Configure Mode:")), rV.default.createElement(x0, {
        options: X,
        onChange: I,
        onCancel: () => A()
    }), rV.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1,
        gap: 1
    }, rV.default.createElement(C, {
        dimColor: !0
    }, rV.default.createElement(C, {
        bold: !0,
        dimColor: !0
    }, "Auto-allow mode:"), " ", "Commands will try to run in the sandbox automatically, and attempts to run outside of the sandbox fallback to regular permissions. Explicit ask/deny rules are always respected."), rV.default.createElement(C, {
        dimColor: !0
    }, "Learn more:", " ", rV.default.createElement(X9, {
        url: "https://code.claude.com/docs/en/sandboxing"
    }, "code.claude.com/docs/en/sandboxing"))))), rV.default.createElement(fX, {
        key: "overrides",
        title: "Overrides"
    }, rV.default.createElement(JI9, {
        onComplete: A
    })), rV.default.createElement(fX, {
        key: "config",
        title: "Config"
    }, rV.default.createElement(ZI9, null)))))
}
