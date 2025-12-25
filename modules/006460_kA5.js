function kA5() {
    if (s50) return;
    let A = jA(),
        Q = uTA(),
        B = vA5();
    try {
        let G = A.existsSync(B),
            Z = A.existsSync(Q);
        if (G) {
            A.renameSync(B, Q), k("Renamed installed_plugins_v2.json to installed_plugins.json");
            let Y = TR();
            HQ2(Y)
        } else if (Z) {
            let Y = A.readFileSync(Q, {
                    encoding: "utf-8"
                }),
                J = JSON.parse(Y);
            if ((typeof J?.version === "number" ? J.version : 1) === 1) {
                let I = kTA.parse(J),
                    W = A70(I);
                A.writeFileSync(Q, JSON.stringify(W, null, 2), {
                    encoding: "utf-8",
                    flush: !0
                }), k(`Converted installed_plugins.json from V1 to V2 format (${Object.keys(I.plugins).length} plugins)`), HQ2(W)
            }
        }
        s50 = !0
    } catch (G) {
        let Z = G instanceof Error ? G.message : String(G);
        k(`Failed to migrate plugin files: ${Z}`, {
            level: "error"
        }), t(G instanceof Error ? G : Error(`Failed to migrate plugin files: ${Z}`)), s50 = !0
    }
}

