async function CKA(A, Q, B) {
    if (!oG()) return;
    A((G) => {
        try {
            let Z = G.snapshots.at(-1);
            if (!Z) return t(Error("FileHistory: Missing most recent snapshot")), n("tengu_file_history_track_edit_failed", {}), G;
            let Y = B72(Q);
            if (Z.trackedFileBackups[Y]) return G;
            let J = G.trackedFiles.has(Y) ? G.trackedFiles : new Set(G.trackedFiles).add(Y),
                I = !jA().existsSync(Q),
                W = I ? nZ0(null, 1) : nZ0(Q, 1),
                K = sf(Z);
            K.trackedFileBackups[Y] = W;
            let V = {
                ...G,
                snapshots: [...G.snapshots.slice(0, -1), K],
                trackedFiles: J
            };
            return Z72(V), o81(B, K, !0).catch((H) => {
                t(Error(`FileHistory: Failed to record snapshot: ${H}`))
            }), n("tengu_file_history_track_edit_success", {
                isNewFile: I,
                version: W.version
            }), k(`FileHistory: Tracked file modification for ${Q}`), V
        } catch (Z) {
            return t(Z), n("tengu_file_history_track_edit_failed", {}), G
        }
    })
}
