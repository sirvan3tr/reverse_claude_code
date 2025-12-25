function A70(A) {
    let Q = {};
    for (let [B, G] of Object.entries(A.plugins)) {
        let Z = Fk(B, G.version);
        Q[B] = [{
            scope: "user",
            installPath: Z,
            version: G.version,
            installedAt: G.installedAt,
            lastUpdated: G.lastUpdated,
            gitCommitSha: G.gitCommitSha,
            isLocal: G.isLocal
        }]
    }
    return {
        version: 2,
        plugins: Q
    }
}

