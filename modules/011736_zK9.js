function zK9(A, Q, B) {
    let G = DK9(A),
        Z = jA();
    if (!Z.existsSync(G)) Z.mkdirSync(G);
    let Y;
    try {
        let J = `${A}.lock`,
            X = Date.now();
        Y = FK9.lockSync(A, {
            lockfilePath: J
        });
        let I = Date.now() - X;
        if (I > 100) k("Lock acquisition took longer than expected - another Claude instance may be running"), n("tengu_config_lock_contention", {
            lock_time_ms: I
        });
        if (H6A && A === lD() && Z.existsSync(A)) {
            let H = Z.statSync(A);
            if (H.mtimeMs !== H6A.mtime || H.size !== H6A.size) n("tengu_config_stale_write", {
                read_mtime: H6A.mtime,
                write_mtime: H.mtimeMs,
                read_size: H6A.size,
                write_size: H.size
            })
        }
        let W = ds(A, Q),
            K = B(W);
        if (K === W) return;
        let V = Object.fromEntries(Object.entries(K).filter(([H, D]) => JSON.stringify(D) !== JSON.stringify(Q[H])));
        if (Z.existsSync(A)) try {
            let H = `${A}.backup`;
            Z.copyFileSync(A, H)
        } catch (H) {
            k(`Failed to backup config: ${H}`, {
                level: "error"
            })
        }
        dR(A, JSON.stringify(V, null, 2), {
            encoding: "utf-8",
            mode: !Z.existsSync(A) ? 384 : void 0
        })
    } finally {
        if (Y) Y()
    }
}

