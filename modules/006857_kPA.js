async function kPA(A, Q) {
    if (!oG()) return;
    let B = null;
    if (A((G) => {
            let Z = G;
            try {
                let Y = G.snapshots.findLast((X) => X.messageId === Q);
                if (!Y) return t(Error(`FileHistory: Snapshot for ${Q} not found`)), n("tengu_file_history_rewind_failed", {
                    trackedFilesCount: Z.trackedFiles.size,
                    snapshotFound: !1
                }), B = Error("The selected snapshot was not found"), Z;
                k(`FileHistory: [Rewind] Rewinding to snapshot for ${Q}`);
                let J = A72(Z, Y, !1);
                k(`FileHistory: [Rewind] Finished rewinding to ${Q}`), n("tengu_file_history_rewind_success", {
                    trackedFilesCount: Z.trackedFiles.size,
                    filesChangedCount: J?.filesChanged?.length
                })
            } catch (Y) {
                B = Y, t(Y), n("tengu_file_history_rewind_failed", {
                    trackedFilesCount: Z.trackedFiles.size,
                    snapshotFound: !0
                })
            }
            return Z
        }), B) throw B
}

