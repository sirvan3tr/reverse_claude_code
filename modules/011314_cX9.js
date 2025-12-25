function cX9({
    onComplete: A,
    args: Q
}) {
    let B = pX9(Q),
        G = pG7(B),
        [Z, Y] = n$.useState(G),
        [J, X] = n$.useState(cG7(G)),
        [I, W] = n$.useState(Z.type === "add-marketplace" ? Z.initialValue || "" : ""),
        [K, V] = n$.useState(0),
        [H, D] = n$.useState(null),
        [F, E] = n$.useState(null),
        [, z] = LQ(),
        $ = xQ(),
        L = B.type === "marketplace" && B.action === "add" && B.target !== void 0,
        N = n$.useCallback(async () => {
            let {
                enabled: j,
                disabled: P,
                errors: b
            } = await u7(), [S, u] = await Promise.all([F2A(), E2A()]);
            z((g) => {
                let s = g.plugins.errors.filter((e) => e.source === "lsp-manager" || e.source.startsWith("plugin:")),
                    c = new Set(b.map((e) => e.type === "generic-error" ? `generic-error:${e.source}:${e.error}` : `${e.type}:${e.source}`)),
                    d = [...s.filter((e) => {
                        let QA = e.type === "generic-error" ? `generic-error:${e.source}:${e.error}` : `${e.type}:${e.source}`;
                        return !c.has(QA)
                    }), ...b];
                return {
                    ...g,
                    plugins: {
                        ...g.plugins,
                        enabled: j,
                        disabled: P,
                        commands: S,
                        agents: u,
                        errors: d
                    }
                }
            })
        }, [z]),
        M = n$.useCallback((j) => {
            if (X(j), D(null), j === "discover") Y({
                type: "discover-plugins"
            });
            else if (j === "installed") Y({
                type: "manage-plugins"
            });
            else if (j === "marketplaces") Y({
                type: "manage-marketplaces"
            });
            else if (j === "errors") Y({
                type: "plugin-errors"
            })
        }, []);
    if (n$.useEffect(() => {
            if (Z.type === "menu") A()
        }, [Z.type, A]), x1((j, P) => {
            if (P.tab && (Z.type === "discover-plugins" || Z.type === "browse-marketplace" || Z.type === "manage-plugins" || Z.type === "manage-marketplaces" || Z.type === "plugin-errors")) {
                let b = AfA.indexOf(J),
                    S = P.shift ? (b - 1 + AfA.length) % AfA.length : (b + 1) % AfA.length,
                    u = AfA[S];
                if (u) M(u);
                return
            }
            if (P.escape) {
                if (Z.type === "add-marketplace") X("marketplaces"), Y({
                    type: "manage-marketplaces"
                }), W(""), D(null);
                return
            }
        }), n$.useEffect(() => {
            if (F) A(F)
        }, [F, A]), n$.useEffect(() => {
            if (Z.type === "help") A()
        }, [Z.type, A]), Z.type === "help") return fQ.createElement(T, {
        flexDirection: "column"
    }, fQ.createElement(C, {
        bold: !0
    }, "Plugin Command Usage:"), fQ.createElement(C, null, " "), fQ.createElement(C, {
        dimColor: !0
    }, "Installation:"), fQ.createElement(C, null, " /plugin install - Browse and install plugins"), fQ.createElement(C, null, " ", "/plugin install <marketplace> - Install from specific marketplace"), fQ.createElement(C, null, " /plugin install <plugin> - Install specific plugin"), fQ.createElement(C, null, " ", "/plugin install <plugin>@<market> - Install plugin from marketplace"), fQ.createElement(C, null, " "), fQ.createElement(C, {
        dimColor: !0
    }, "Management:"), fQ.createElement(C, null, " /plugin manage - Manage installed plugins"), fQ.createElement(C, null, " /plugin enable <plugin> - Enable a plugin"), fQ.createElement(C, null, " /plugin disable <plugin> - Disable a plugin"), fQ.createElement(C, null, " /plugin uninstall <plugin> - Uninstall a plugin"), fQ.createElement(C, null, " "), fQ.createElement(C, {
        dimColor: !0
    }, "Marketplaces:"), fQ.createElement(C, null, " /plugin marketplace - Marketplace management menu"), fQ.createElement(C, null, " /plugin marketplace add - Add a marketplace"), fQ.createElement(C, null, " ", "/plugin marketplace add <path/url> - Add marketplace directly"), fQ.createElement(C, null, " /plugin marketplace update - Update marketplaces"), fQ.createElement(C, null, " ", "/plugin marketplace update <name> - Update specific marketplace"), fQ.createElement(C, null, " /plugin marketplace remove - Remove a marketplace"), fQ.createElement(C, null, " ", "/plugin marketplace remove <name> - Remove specific marketplace"), fQ.createElement(C, null, " /plugin marketplace list - List all marketplaces"), fQ.createElement(C, null, " "), fQ.createElement(C, {
        dimColor: !0
    }, "Validation:"), fQ.createElement(C, null, " ", "/plugin validate <path> - Validate a manifest file or directory"), fQ.createElement(C, null, " "), fQ.createElement(C, {
        dimColor: !0
    }, "Other:"), fQ.createElement(C, null, " /plugin - Main plugin menu"), fQ.createElement(C, null, " /plugin help - Show this help"), fQ.createElement(C, null, " /plugins - Alias for /plugin"));
    if (Z.type === "validate") return fQ.createElement(mX9, {
        onComplete: A,
        path: Z.path
    });
    if (Z.type === "marketplace-menu") return Y({
        type: "menu"
    }), null;
    if (Z.type === "marketplace-list") return fQ.createElement(dG7, {
        onComplete: A
    });
    if (Z.type === "add-marketplace") return fQ.createElement(zX9, {
        inputValue: I,
        setInputValue: W,
        cursorOffset: K,
        setCursorOffset: V,
        error: H,
        setError: D,
        result: F,
        setResult: E,
        setViewState: Y,
        onAddComplete: N,
        cliMode: L
    });
    let R = fQ.createElement(mG7, {
        activeTab: J
    });
    if (Z.type === "manage-marketplaces") return fQ.createElement(T, {
        flexDirection: "column"
    }, fQ.createElement($X9, {
        setViewState: Y,
        error: H,
        setError: D,
        setResult: E,
        exitState: $,
        onManageComplete: N,
        targetMarketplace: Z.targetMarketplace,
        action: Z.action
    }, R));
    if (Z.type === "discover-plugins") return fQ.createElement(T, {
        flexDirection: "column"
    }, fQ.createElement(MX9, {
        error: H,
        setError: D,
        result: F,
        setResult: E,
        setViewState: Y,
        onInstallComplete: N,
        targetPlugin: Z.targetPlugin
    }, R));
    if (Z.type === "browse-marketplace") return fQ.createElement(T, {
        flexDirection: "column"
    }, fQ.createElement(SO0, {
        error: H,
        setError: D,
        result: F,
        setResult: E,
        setViewState: Y,
        onInstallComplete: N,
        targetMarketplace: Z.targetMarketplace,
        targetPlugin: Z.targetPlugin
    }, R));
    if (Z.type === "manage-plugins") return fQ.createElement(T, {
        flexDirection: "column"
    }, fQ.createElement(PX9, {
        setViewState: Y,
        setResult: E,
        onManageComplete: N,
        targetPlugin: Z.targetPlugin,
        targetMarketplace: Z.targetMarketplace,
        action: Z.action
    }, R));
    if (Z.type === "plugin-errors") return fQ.createElement(T, {
        flexDirection: "column"
    }, fQ.createElement(yX9, {
        setViewState: Y
    }, R));
    if (Z.type === "installation-status") return fQ.createElement(fX9, {
        onComplete: () => Y({
            type: "menu"
        })
    });
    return fQ.createElement(T, {
        flexDirection: "column"
    }, fQ.createElement(SO0, {
        error: H,
        setError: D,
        result: F,
        setResult: E,
        setViewState: Y,
        onInstallComplete: N,
        targetMarketplace: "claude-plugin-directory"
    }, R))
}
