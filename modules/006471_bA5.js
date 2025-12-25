function bA5(A) {
    let B = TR().plugins[A];
    if (!B || B.length === 0) return;
    let G = B[0];
    if (!G) return;
    return {
        version: G.version || "unknown",
        installedAt: G.installedAt || new Date().toISOString(),
        lastUpdated: G.lastUpdated,
        installPath: G.installPath,
        gitCommitSha: G.gitCommitSha,
        isLocal: G.isLocal
    }
}

