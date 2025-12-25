function TG7(A) {
    let Q = jA(),
        B = LX9(),
        G = `${B}.${MG7(8).toString("hex")}.tmp`;
    try {
        let Z = NX9(vQ(), "plugins");
        Q.mkdirSync(Z);
        let Y = JSON.stringify(A, null, 2);
        Q.writeFileSync(G, Y, {
            encoding: "utf-8",
            mode: 384,
            flush: !0
        }), Q.renameSync(G, B), k("Install counts cache saved successfully")
    } catch (Z) {
        t(Z instanceof Error ? Z : Error(String(Z)));
        try {
            if (Q.existsSync(G)) Q.unlinkSync(G)
        } catch {}
    }
}
