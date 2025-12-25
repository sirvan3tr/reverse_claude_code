var wm = O(() => {
    yx();
    Z4A();
    Q0();
    FY();
    AB();
    DB();
    N0();
    qX();
    e2();
    vc2 = ["commands", "agents", "output-styles", "skills"];
    Fd = W0(async function(A, Q) {
        let B = Date.now(),
            G = nV1(vQ(), A),
            Z = nV1(BL(), ".claude", A),
            Y = pq0(A, Q),
            [J, X, I] = await Promise.all([mq0(Z).then((E) => E.map((z) => ({
                ...z,
                baseDir: Z,
                source: "policySettings"
            }))), UV("userSettings") ? mq0(G).then((E) => E.map((z) => ({
                ...z,
                baseDir: G,
                source: "userSettings"
            }))) : Promise.resolve([]), UV("projectSettings") ? Promise.all(Y.map((E) => mq0(E).then((z) => z.map(($) => ({
                ...$,
                baseDir: E,
                source: "projectSettings"
            }))))) : Promise.resolve([])]),
            W = I.flat(),
            K = [...J, ...X, ...W],
            V = await Promise.all(K.map((E) => c27(E.filePath))),
            H = new Map,
            D = [];
        for (let [E, z] of K.entries()) {
            let $ = V[E] ?? null;
            if ($ === null) {
                D.push(z);
                continue
            }
            let L = H.get($);
            if (L !== void 0) {
                k(`Skipping duplicate file '${z.filePath}' from ${z.source} (same inode already loaded from ${L})`);
                continue
            }
            H.set($, z.source), D.push(z)
        }
        let F = K.length - D.length;
        if (F > 0) k(`Deduplicated ${F} files in ${A} (same inode via symlinks or hard links)`);
        return n("tengu_dir_search", {
            durationMs: Date.now() - B,
            managedFilesFound: J.length,
            userFilesFound: X.length,
            projectFilesFound: W.length,
            projectDirsSearched: Y.length,
            subdir: A
        }), D
    }, (A, Q) => `${A}:${Q}`)
});
