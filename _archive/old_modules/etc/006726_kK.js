var kK = O(() => {
    e2();
    HQ();
    o0();
    Kz();
    Q0();
    c1();
    DB();
    SX();
    sBA();
    u6();
    AB();
    r50();
    KZ();
    qm();
    u7 = W0(async () => {
        let A = await t65(),
            Q = [...A.plugins],
            B = [...A.errors],
            G = AP0();
        if (G.length > 0) {
            let Y = await A85(G);
            Q.push(...Y.plugins), B.push(...Y.errors)
        }
        k(`Found ${Q.length} plugins (${Q.filter((Y)=>Y.enabled).length} enabled, ${Q.filter((Y)=>!Y.enabled).length} disabled)`);
        let Z = Q.filter((Y) => Y.enabled);
        if (Z.length > 0) v9("plugins");
        return {
            enabled: Z,
            disabled: Q.filter((Y) => !Y.enabled),
            errors: B
        }
    })
});
