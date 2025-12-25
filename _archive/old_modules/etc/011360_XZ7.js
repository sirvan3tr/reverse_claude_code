function XZ7({
    onDone: A,
    isExtensionInstalled: Q,
    configEnabled: B,
    isClaudeAISubscriber: G
}) {
    let [Z] = LQ(), [Y, J] = gX.useState(0), [X, I] = gX.useState(B ?? !1), K = Z.mcp.clients.find((D) => D.name === Rk)?.type === "connected";

    function V(D) {
        switch (D) {
            case "install-extension":
                J((F) => F + 1), F5(ZZ7);
                break;
            case "reconnect":
                J((F) => F + 1), F5(JZ7);
                break;
            case "manage-permissions":
                J((F) => F + 1), F5(YZ7);
                break;
            case "toggle-default": {
                let F = !X;
                d0((E) => ({
                    ...E,
                    claudeInChromeDefaultEnabled: F
                })), I(F);
                break
            }
        }
    }
    let H = [];
    if (Q) H.push({
        label: "Manage permissions",
        value: "manage-permissions"
    }, {
        label: "Reconnect extension",
        value: "reconnect"
    });
    else H.push({
        label: "Install Chrome extension",
        value: "install-extension"
    });
    return H.push({
        label: `Enabled by default: ${X?"Yes":"No"}`,
        value: "toggle-default"
    }), gX.default.createElement(I6, {
        title: "Claude in Chrome (Beta)",
        onCancel: () => A(),
        color: "chromeYellow"
    }, gX.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, gX.default.createElement(C, null, "Claude in Chrome works with the Chrome extension to let you control your browser directly from Claude Code. Navigate websites, fill forms, capture screenshots, record GIFs, and debug with console logs and network requests."), !G && gX.default.createElement(C, {
        color: "error"
    }, "Claude in Chrome requires a claude.ai subscription."), gX.default.createElement(T, {
        flexDirection: "column"
    }, gX.default.createElement(C, null, "Status:", " ", K ? gX.default.createElement(C, {
        color: "success"
    }, "Enabled") : gX.default.createElement(C, {
        color: "inactive"
    }, "Disabled")), gX.default.createElement(C, null, "Extension:", " ", Q ? gX.default.createElement(C, {
        color: "success"
    }, "Installed") : gX.default.createElement(C, {
        color: "warning"
    }, "Not detected"))), gX.default.createElement(x0, {
        key: Y,
        options: H,
        onChange: V,
        onCancel: () => A(),
        hideIndexes: !0
    }), gX.default.createElement(C, null, gX.default.createElement(C, {
        bold: !0
    }, "Usage: "), gX.default.createElement(C, {
        dimColor: !0
    }, "claude --chrome"), gX.default.createElement(C, null, " or "), gX.default.createElement(C, {
        dimColor: !0
    }, "claude --no-chrome")), Q && gX.default.createElement(C, {
        dimColor: !0
    }, "Site-level permissions are inherited from the Chrome extension. Manage permissions in the Chrome extension settings to control which sites Claude can browse, click, and type on.")))
}
