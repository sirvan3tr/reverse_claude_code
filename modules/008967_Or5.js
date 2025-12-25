async function Or5(A, Q) {
    let B = Date.now();
    if (k("[FileIndex] getFilesUsingGit called"), !await wr5()) return k("[FileIndex] not a git repo, returning null"), null;
    try {
        let G = Date.now(),
            Z = await qr5(A);
        if (k(`[FileIndex] git rev-parse took ${Date.now()-G}ms`), !Z) return k("[FileIndex] git rev-parse --show-toplevel failed, falling back to ripgrep"), null;
        let Y = t1(),
            J = Date.now(),
            X = await g6("git", ["ls-files", "--recurse-submodules"], {
                timeout: 5000,
                abortSignal: A,
                cwd: Y
            });
        if (k(`[FileIndex] git ls-files (tracked) took ${Date.now()-J}ms`), X.code !== 0) return k(`[FileIndex] git ls-files failed (code=${X.code}, stderr=${X.stderr}), falling back to ripgrep`), null;
        let I = X.stdout.trim().split(`
`).filter(Boolean),
            W = nQ(),
            K = Sc2(I, Z, W),
            V = Lr5(Z, Y);
        if (V) {
            let D = K.length;
            K = V.filter(K), k(`[FileIndex] applied ignore patterns: ${D} -> ${K.length} files`)
        }
        ovA = K;
        let H = Date.now() - B;
        if (k(`[FileIndex] git ls-files: ${K.length} tracked files in ${H}ms`), n("tengu_file_suggestions_git_ls_files", {
                file_count: K.length,
                tracked_count: K.length,
                untracked_count: 0,
                duration_ms: H
            }), !C$0) C$0 = g6("git", Q ? ["ls-files", "--others", "--exclude-standard"] : ["ls-files", "--others"], {
            timeout: 1e4,
            cwd: Y
        }).then((F) => {
            if (F.code === 0) {
                let E = F.stdout.trim().split(`
`).filter(Boolean);
                k(`[FileIndex] background untracked fetch: ${E.length} files`), Nr5(E, Z)
            }
        }).catch((F) => {
            k(`[FileIndex] background untracked fetch failed: ${F}`)
        }).finally(() => {
            C$0 = null
        });
        return K
    } catch (G) {
        return k(`[FileIndex] git ls-files error: ${G instanceof Error?G.message:String(G)}`), null
    }
}

