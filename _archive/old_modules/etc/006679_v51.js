var v51 = O(() => {
    e2();
    HQ();
    kK();
    Q0();
    wm();
    eG0 = W0(async () => {
        let {
            enabled: A,
            errors: Q
        } = await u7(), B = [];
        if (Q.length > 0) k(`Plugin loading errors: ${Q.map((G)=>PR(G)).join(", ")}`);
        for (let G of A) {
            let Z = new Set;
            if (G.outputStylesPath) try {
                let Y = o62(G.outputStylesPath, G.name, Z);
                if (B.push(...Y), Y.length > 0) k(`Loaded ${Y.length} output styles from plugin ${G.name} default directory`)
            } catch (Y) {
                k(`Failed to load output styles from plugin ${G.name} default directory: ${Y}`, {
                    level: "error"
                })
            }
            if (G.outputStylesPaths)
                for (let Y of G.outputStylesPaths) try {
                    let X = jA().statSync(Y);
                    if (X.isDirectory()) {
                        let I = o62(Y, G.name, Z);
                        if (B.push(...I), I.length > 0) k(`Loaded ${I.length} output styles from plugin ${G.name} custom path: ${Y}`)
                    } else if (X.isFile() && Y.endsWith(".md")) {
                        let I = r62(Y, G.name, Z);
                        if (I) B.push(I), k(`Loaded output style from plugin ${G.name} custom file: ${Y}`)
                    }
                } catch (J) {
                    k(`Failed to load output styles from plugin ${G.name} custom path ${Y}: ${J}`, {
                        level: "error"
                    })
                }
        }
        return k(`Total plugin output styles loaded: ${B.length}`), B
    })
});
