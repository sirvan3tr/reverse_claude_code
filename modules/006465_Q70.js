function Q70(A) {
    let Q = jA(),
        B = uTA();
    try {
        let G = ua(vQ(), "plugins");
        if (!Q.existsSync(G)) Q.mkdirSync(G);
        let Z = JSON.stringify(A, null, 2);
        Q.writeFileSync(B, Z, {
            encoding: "utf-8",
            flush: !0
        }), Dk = A, k(`Saved ${Object.keys(A.plugins).length} installed plugins to ${B}`)
    } catch (G) {
        let Z = G instanceof Error ? G.message : String(G);
        throw t(G instanceof Error ? G : Error(`Failed to save installed_plugins.json: ${Z}`)), G
    }
}

