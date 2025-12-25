async function $KA(A, Q) {
    if (!oG()) return;
    A((B) => {
        try {
            let G = jA(),
                Z = new Date,
                Y = {},
                J = B.snapshots.at(-1);
            if (J) {
                k(`FileHistory: Making snapshot for message ${Q}`);
                for (let W of B.trackedFiles) try {
                    let K = G72(W);
                    if (!G.existsSync(K)) {
                        let V = J.trackedFileBackups[W],
                            H = V ? V.version + 1 : 1;
                        Y[W] = {
                            backupFileName: null,
                            version: H,
                            backupTime: new Date
                        }, n("tengu_file_history_backup_deleted_file", {
                            version: H
                        }), k(`FileHistory: Missing tracked file: ${W}`)
                    } else {
                        let V = J.trackedFileBackups[W];
                        if (V && V.backupFileName !== null && !Q72(K, V.backupFileName)) {
                            Y[W] = V;
                            continue
                        }
                        let H = V ? V.version + 1 : 1,
                            D = nZ0(K, H);
                        Y[W] = D
                    }
                } catch (K) {
                    t(K), n("tengu_file_history_backup_file_failed", {})
                }
            }
            let X = {
                    messageId: Q,
                    trackedFileBackups: Y,
                    timestamp: Z
                },
                I = {
                    ...B,
                    snapshots: [...B.snapshots, X]
                };
            return Z72(I), o81(Q, X, !1).catch((W) => {
                t(Error(`FileHistory: Failed to record snapshot: ${W}`))
            }), k(`FileHistory: Added snapshot for ${Q}, tracking ${B.trackedFiles.size} files`), n("tengu_file_history_snapshot_success", {
                trackedFilesCount: B.trackedFiles.size,
                snapshotCount: I.snapshots.length
            }), I
        } catch (G) {
            return t(G), n("tengu_file_history_snapshot_failed", {}), B
        }
    })
}
