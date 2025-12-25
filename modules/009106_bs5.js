async function bs5(A) {
    let {
        stdout: Q,
        code: B
    } = await WQ("git", ["ls-files", "--others", "--exclude-standard"], {
        timeout: aW1,
        preserveOutputOnError: !1
    });
    if (B !== 0 || !Q.trim()) return null;
    let G = Q.trim().split(`
`).filter(Boolean);
    if (G.length === 0) return null;
    let Z = new Map;
    for (let Y of G.slice(0, A)) Z.set(Y, {
        added: 0,
        removed: 0,
        isBinary: !1,
        isUntracked: !0
    });
    return Z
}

