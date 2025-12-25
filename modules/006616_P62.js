function P62(A, Q) {
    try {
        let G = zQ().pluginConfigs?.[A]?.mcpServers?.[Q];
        if (!G) return null;
        return k(`Loaded user config for ${A}/${Q} from settings`), G
    } catch (B) {
        let G = B instanceof Error ? B : Error(String(B));
        return t(G), k(`Failed to load user config for ${A}/${Q}: ${B}`, {
            level: "error"
        }), null
    }
}

