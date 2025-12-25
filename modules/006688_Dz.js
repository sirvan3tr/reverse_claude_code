async function Dz(A, Q, B = "user", G, Z) {
    let Y = typeof Q.source === "string" && Z ? Z : Q.source,
        J = await C2A(Y, {
            manifest: Q
        }),
        X = await R31(J.path),
        I = G82(),
        W = J.manifest.version || Q.version || "unknown",
        K = typeof Q.source === "string",
        V = Fk(A, W),
        H = J.path;
    if (J.path !== V) {
        if (Q82(B82(V), {
                recursive: !0
            }), u65(V)) m65(V, {
            recursive: !0,
            force: !0
        });
        let D = J.path.endsWith(YZ0) ? J.path : J.path + YZ0;
        if (V.startsWith(D)) {
            let E = d65(p65(), `claude-plugin-temp-${Date.now()}`);
            await GZ0(J.path, E), Q82(B82(V), {
                recursive: !0
            }), await GZ0(E, V)
        } else await GZ0(J.path, V);
        H = V
    }
    return G70(A, {
        version: W,
        installedAt: I,
        lastUpdated: I,
        installPath: H,
        gitCommitSha: X,
        isLocal: K
    }, B, G), H
}

