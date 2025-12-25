function AV1() {
    let [, A] = LQ(), Q = eK1.useCallback(async () => {
        try {
            let {
                enabled: B,
                disabled: G,
                errors: Z
            } = await u7(), Y = [], J = [];
            try {
                Y = await F2A()
            } catch (X) {
                let I = X instanceof Error ? X.message : String(X);
                Z.push({
                    type: "generic-error",
                    source: "plugin-commands",
                    error: `Failed to load plugin commands: ${I}`
                })
            }
            try {
                J = await E2A()
            } catch (X) {
                let I = X instanceof Error ? X.message : String(X);
                Z.push({
                    type: "generic-error",
                    source: "plugin-agents",
                    error: `Failed to load plugin agents: ${I}`
                })
            }
            try {
                await Vo()
            } catch (X) {
                let I = X instanceof Error ? X.message : String(X);
                Z.push({
                    type: "generic-error",
                    source: "plugin-hooks",
                    error: `Failed to load plugin hooks: ${I}`
                })
            }
            A((X) => {
                let I = X.plugins.errors.filter((H) => H.source === "lsp-manager" || H.source.startsWith("plugin:")),
                    W = new Set(Z.map((H) => H.type === "generic-error" ? `generic-error:${H.source}:${H.error}` : `${H.type}:${H.source}`)),
                    V = [...I.filter((H) => {
                        let D = H.type === "generic-error" ? `generic-error:${H.source}:${H.error}` : `${H.type}:${H.source}`;
                        return !W.has(D)
                    }), ...Z];
                return {
                    ...X,
                    plugins: {
                        ...X.plugins,
                        enabled: B,
                        disabled: G,
                        commands: Y,
                        agents: J,
                        errors: V
                    }
                }
            }), k(`Loaded plugins - Enabled: ${B.length}, Disabled: ${G.length}, Commands: ${Y.length}, Agents: ${J.length}, Errors: ${Z.length}`)
        } catch (B) {
            let G = B instanceof Error ? B : Error(String(B));
            t(G), k(`Error loading plugins: ${B}`), A((Z) => {
                let Y = Z.plugins.errors.filter((X) => X.source === "lsp-manager" || X.source.startsWith("plugin:")),
                    J = {
                        type: "generic-error",
                        source: "plugin-system",
                        error: G.message
                    };
                return {
                    ...Z,
                    plugins: {
                        ...Z.plugins,
                        enabled: [],
                        disabled: [],
                        commands: [],
                        agents: [],
                        errors: [...Y, J]
                    }
                }
            })
        }
    }, [A]);
    return eK1.useEffect(() => {
        Q()
    }, [Q]), {
        refreshPlugins: Q
    }
}
