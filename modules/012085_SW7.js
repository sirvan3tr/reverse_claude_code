function SW7() {
    let A = yfA(),
        Q = {
            messages: 0,
            errors: 0
        },
        B = jA();
    try {
        let G = vQ(),
            Z = $q(G, "file-history");
        if (!B.existsSync(Z)) return Q;
        let J = B.readdirSync(Z).filter((X) => X.isDirectory()).map((X) => $q(Z, X.name));
        for (let X of J) try {
            if (!B.existsSync(X)) continue;
            if (B.statSync(X).mtime < A) B.rmSync(X, {
                recursive: !0,
                force: !0
            }), Q.messages++
        } catch {
            Q.errors++
        }
        try {
            if (B.isDirEmptySync(Z)) B.rmdirSync(Z)
        } catch {}
    } catch (G) {
        t(G)
    }
    return Q
}

