function TR() {
    if (Dk !== null) return Dk;
    let A = uTA();
    try {
        let Q = e50();
        if (Q) {
            if (Q.version === 2) {
                let Z = bTA.parse(Q.data);
                return Dk = Z, k(`Loaded ${Object.keys(Z.plugins).length} installed plugins from ${A}`), Z
            }
            let B = kTA.parse(Q.data),
                G = A70(B);
            return Dk = G, k(`Loaded and converted ${Object.keys(B.plugins).length} plugins from V1 format`), G
        }
        return k("installed_plugins.json doesn't exist, returning empty V2 object"), Dk = {
            version: 2,
            plugins: {}
        }, Dk
    } catch (Q) {
        let B = Q instanceof Error ? Q.message : String(Q);
        return k(`Failed to load installed_plugins.json: ${B}. Starting with empty state.`, {
            level: "error"
        }), t(Q instanceof Error ? Q : Error(`Failed to load installed_plugins.json: ${B}`)), Dk = {
            version: 2,
            plugins: {}
        }, Dk
    }
}

