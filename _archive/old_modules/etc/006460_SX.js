var SX = O(() => {
    K5();
    e2();
    AB();
    HQ();
    Q0();
    c1();
    u6();
    SJ();
    DB();
    Kz();
    sBA();
    gTA = {
        GIT_TERMINAL_PROMPT: "0",
        GIT_ASKPASS: ""
    };
    W$ = W0(async (A) => {
        let Q = await t3(),
            B = Q[A];
        if (!B) throw Error(`Marketplace '${A}' not found in configuration. Available marketplaces: ${Object.keys(Q).join(", ")}`);
        try {
            return a50(B.installLocation)
        } catch (Z) {
            k(`Cache corrupted or missing for marketplace ${A}, re-fetching from source: ${Z instanceof Error?Z.message:String(Z)}`, {
                level: "warn"
            })
        }
        let {
            marketplace: G
        } = await n50(B.source);
        return Q[A].lastUpdated = new Date().toISOString(), await jWA(Q), G
    })
});
