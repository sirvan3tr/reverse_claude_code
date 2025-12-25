function o50(A) {
    let Q = A.split("@");
    if (Q.length !== 2) return null;
    let B = Q[0],
        G = Q[1],
        Z = jA(),
        Y = L31();
    if (!Z.existsSync(Y)) return null;
    try {
        let J = Z.readFileSync(Y, {
                encoding: "utf-8"
            }),
            I = JSON.parse(J)[G];
        if (!I) return null;
        let W = SA5(G);
        if (!W) return null;
        let K = W.plugins.find((V) => V.name === B);
        if (!K) return null;
        return {
            entry: K,
            marketplaceInstallLocation: I.installLocation
        }
    } catch {
        return null
    }
}
