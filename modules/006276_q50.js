function q50(A) {
    let Q = jA(),
        B = LR(A, w12);
    try {
        if (!Q.existsSync(B)) return null;
        let G = Q.readFileSync(B, {
                encoding: "utf-8"
            }),
            Z = JSON.parse(G);
        if (Z.version !== V50 || !Array.isArray(Z.entries)) return k(`Session index invalid or version mismatch: expected version ${V50}`), null;
        return Z
    } catch (G) {
        return t(G), null
    }
}

