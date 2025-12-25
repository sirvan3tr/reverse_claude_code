async function aH1() {
    let A = jG7();
    if (A) {
        k("Using cached install counts");
        let Q = new Map;
        for (let B of A.counts) Q.set(B.plugin, B.unique_installs);
        return Q
    }
    try {
        let Q = await PG7(),
            B = {
                version: TO0,
                fetchedAt: new Date().toISOString(),
                counts: Q
            };
        TG7(B);
        let G = new Map;
        for (let Z of Q) G.set(Z.plugin, Z.unique_installs);
        return G
    } catch (Q) {
        return t(Q instanceof Error ? Q : Error(String(Q))), k(`Failed to fetch install counts: ${Q instanceof Error?Q.message:String(Q)}`), null
    }
}

