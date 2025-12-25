function k55(A, Q) {
    for (let B of Q.snapshots) {
        let G = B.trackedFileBackups[A];
        if (G !== void 0 && G.version === 1) return G.backupFileName
    }
    return
}

