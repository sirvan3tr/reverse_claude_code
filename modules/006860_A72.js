function A72(A, Q, B) {
    let G = jA(),
        Z = [],
        Y = 0,
        J = 0;
    for (let X of A.trackedFiles) try {
        let I = G72(X),
            W = Q.trackedFileBackups[X],
            K = W ? W.backupFileName : k55(X, A);
        if (K === void 0) t(Error("FileHistory: Error finding the backup file to apply")), n("tengu_file_history_rewind_restore_file_failed", {
            dryRun: B
        });
        else if (K === null) {
            if (G.existsSync(I)) {
                if (B) {
                    let V = r52(I, void 0);
                    Y += V?.insertions || 0, J += V?.deletions || 0
                } else G.unlinkSync(I), k(`FileHistory: [Rewind] Deleted ${I}`);
                Z.push(I)
            }
        } else if (B) {
            let V = r52(I, K);
            if (Y += V?.insertions || 0, J += V?.deletions || 0, V?.insertions || V?.deletions) Z.push(I)
        } else if (Q72(I, K)) v55(I, K), k(`FileHistory: [Rewind] Restored ${I} from ${K}`), Z.push(I)
    } catch (I) {
        t(I), n("tengu_file_history_rewind_restore_file_failed", {
            dryRun: B
        })
    }
    return {
        filesChanged: Z,
        insertions: Y,
        deletions: J
    }
}

