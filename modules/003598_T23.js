function T23() {
    if (li1 || ni1) return;
    li1 = !0;
    let A = x23();
    if (A.length === 0) return;
    k(`Watching for changes in setting files ${A.join(", ")}...`), cYA = xFB.watch(A, {
        persistent: !0,
        ignoreInitial: !0,
        depth: 0,
        awaitWriteFinish: {
            stabilityThreshold: ii1?.stabilityThreshold ?? R23,
            pollInterval: ii1?.pollInterval ?? _23
        },
        ignored: (Q) => Q.split(NA1.sep).some((B) => B === ".git"),
        ignorePermissionErrors: !0,
        usePolling: !1,
        atomic: !0
    }), cYA.on("change", y23), cYA.on("unlink", v23), B3(async () => fFB())
}

