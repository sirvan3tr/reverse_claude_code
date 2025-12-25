function S62(A, Q, B) {
    try {
        let G = zQ();
        if (!G.pluginConfigs) G.pluginConfigs = {};
        if (!G.pluginConfigs[A]) G.pluginConfigs[A] = {};
        if (!G.pluginConfigs[A].mcpServers) G.pluginConfigs[A].mcpServers = {};
        G.pluginConfigs[A].mcpServers[Q] = B;
        let Z = nB("userSettings", G);
        if (Z.error) throw Z.error;
        k(`Saved user config for ${A}/${Q} to user settings`)
    } catch (G) {
        let Z = G instanceof Error ? G : Error(String(G));
        throw t(Z), Error(`Failed to save user configuration for ${A}/${Q}: ${Z.message}`)
    }
}

