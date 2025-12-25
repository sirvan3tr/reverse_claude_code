async function v52() {
    let A = {};
    try {
        let {
            enabled: Q
        } = await u7();
        for (let B of Q) {
            let G = [],
                Z = await x52(B, G);
            if (Z && Object.keys(Z).length > 0) Object.assign(A, Z), k(`Loaded ${Object.keys(Z).length} LSP server(s) from plugin: ${B.name}`);
            if (G.length > 0) k(`${G.length} error(s) loading LSP servers from plugin: ${B.name}`)
        }
        k(`Total LSP servers loaded: ${Object.keys(A).length}`)
    } catch (Q) {
        t(Q instanceof Error ? Q : Error(`Failed to load LSP servers: ${String(Q)}`)), k(`Error loading LSP servers: ${Q instanceof Error?Q.message:String(Q)}`)
    }
    return {
        servers: A
    }
}
