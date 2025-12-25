var UPA = O(() => {
    e2();
    HQ();
    kK();
    Q0();
    wm();
    E2A = W0(async () => {
        let {
            enabled: A,
            errors: Q
        } = await u7(), B = [];
        if (Q.length > 0) k(`Plugin loading errors: ${Q.map((G)=>PR(G)).join(", ")}`);
        for (let G of A) {
            let Z = new Set;
            if (G.agentsPath) try {
                let Y = c62(G.agentsPath, G.name, G.source, Z);
                if (B.push(...Y), Y.length > 0) k(`Loaded ${Y.length} agents from plugin ${G.name} default directory`)
            } catch (Y) {
                k(`Failed to load agents from plugin ${G.name} default directory: ${Y}`, {
                    level: "error"
                })
            }
            if (G.agentsPaths)
                for (let Y of G.agentsPaths) try {
                    let X = jA().statSync(Y);
                    if (X.isDirectory()) {
                        let I = c62(Y, G.name, G.source, Z);
                        if (B.push(...I), I.length > 0) k(`Loaded ${I.length} agents from plugin ${G.name} custom path: ${Y}`)
                    } else if (X.isFile() && Y.endsWith(".md")) {
                        let I = l62(Y, G.name, [], G.source, Z);
                        if (I) B.push(I), k(`Loaded agent from plugin ${G.name} custom file: ${Y}`)
                    }
                } catch (J) {
                    k(`Failed to load agents from plugin ${G.name} custom path ${Y}: ${J}`, {
                        level: "error"
                    })
                }
        }
        return k(`Total plugin agents loaded: ${B.length}`), B
    })
});
