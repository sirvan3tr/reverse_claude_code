function v55(A, Q) {
    let B = jA(),
        G = zKA(Q);
    if (!B.existsSync(G)) {
        n("tengu_file_history_rewind_restore_file_failed", {}), t(Error(`FileHistory: [Rewind] Backup file not found: ${G}`));
        return
    }
    let Z = B.readFileSync(G, {
            encoding: "utf-8"
        }),
        Y = aZ0(A);
    if (!B.existsSync(Y)) B.mkdirSync(Y);
    B.writeFileSync(A, Z, {
        encoding: "utf-8",
        flush: !0
    });
    let J = B.statSync(G).mode;
    e52(A, J)
}

