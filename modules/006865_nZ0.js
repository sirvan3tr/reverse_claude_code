function nZ0(A, Q) {
    let B = A !== null ? y55(A, Q) : null;
    if (A && B) {
        let G = jA(),
            Z = zKA(B),
            Y = aZ0(Z);
        if (!G.existsSync(Y)) G.mkdirSync(Y);
        let J = G.readFileSync(A, {
            encoding: "utf-8"
        });
        G.writeFileSync(Z, J, {
            encoding: "utf-8",
            flush: !0
        });
        let X = G.statSync(A),
            I = X.mode;
        e52(Z, I), n("tengu_file_history_backup_file_created", {
            version: Q,
            fileSize: X.size
        })
    }
    return {
        backupFileName: B,
        version: Q,
        backupTime: new Date
    }
}

