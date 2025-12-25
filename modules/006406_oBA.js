async function oBA(A) {
    let Q = [],
        B = [];
    for (let [G, Z] of Object.entries(A)) {
        if (!rBA(Z.source)) continue;
        let Y = null;
        try {
            Y = await W$(G)
        } catch (J) {
            let X = J instanceof Error ? J.message : String(J);
            B.push({
                name: G,
                error: X
            }), t(J instanceof Error ? J : Error(`Failed to load marketplace ${G}: ${J}`))
        }
        Q.push({
            name: G,
            config: Z,
            data: Y
        })
    }
    return {
        marketplaces: Q,
        failures: B
    }
}

