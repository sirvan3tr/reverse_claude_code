async function V71(A) {
    if (!oG()) return;
    let Q = A.fileHistorySnapshots;
    if (!Q || A.messages.length === 0) return;
    let G = A.messages[A.messages.length - 1]?.sessionId;
    if (!G) {
        t(Error("FileHistory: Failed to copy backups on restore (no previous session id)"));
        return
    }
    let Z = h0();
    if (G === Z) {
        k(`FileHistory: No need to copy file history for resuming with same session id: ${Z}`);
        return
    }
    try {
        for (let Y of Q) {
            let J = !1;
            for (let [X, I] of Object.entries(Y.trackedFileBackups)) {
                if (!I.backupFileName) continue;
                let W = jA(),
                    K = zKA(I.backupFileName, G),
                    V = zKA(I.backupFileName, Z);
                if (W.existsSync(V)) continue;
                if (!W.existsSync(K)) {
                    t(Error(`FileHistory: Failed to copy backup ${I.backupFileName} on restore (backup file does not exist in ${G})`)), J = !0;
                    break
                }
                let H = aZ0(V);
                if (!W.existsSync(H)) W.mkdirSync(H);
                try {
                    W.linkSync(K, V)
                } catch {
                    t(Error("FileHistory: Error hard linking backup file from previous session"));
                    try {
                        W.copyFileSync(K, V)
                    } catch {
                        J = !0, t(Error("FileHistory: Error copying over backup from previous session"))
                    }
                }
                k(`FileHistory: Copied backup ${I.backupFileName} from session ${G} to ${Z}`)
            }
            if (!J) o81(Y.messageId, Y, !1).catch((X) => {
                t(Error("FileHistory: Failed to record copy backup snapshot"))
            });
            else n("tengu_file_history_resume_copy_failed", {
                numSnapshots: Q.length
            })
        }
    } catch (Y) {
        t(Y)
    }
}

