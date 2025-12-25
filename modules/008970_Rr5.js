async function Rr5(A, Q) {
    k(`[FileIndex] getProjectFiles called, respectGitignore=${Q}`);
    let B = await Or5(A, Q);
    if (B !== null) return k(`[FileIndex] using git ls-files result (${B.length} files)`), B;
    k("[FileIndex] git ls-files returned null, falling back to ripgrep");
    let G = Date.now(),
        Z = ["--files", "--follow", "--hidden", "--glob", "!.git/"];
    if (!Q) Z.push("--no-ignore-vcs");
    let J = (await xx(Z, ".", A)).map((I) => TW.relative(nQ(), I)),
        X = Date.now() - G;
    return k(`[FileIndex] ripgrep: ${J.length} files in ${X}ms`), n("tengu_file_suggestions_ripgrep", {
        file_count: J.length,
        duration_ms: X
    }), J
}
