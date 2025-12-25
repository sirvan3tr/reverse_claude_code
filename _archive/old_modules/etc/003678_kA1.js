function kA1() {
    let A = GEB();
    if (!A) return FB(`[SeccompFilter] Cannot find apply-seccomp binary: unsupported architecture ${process.arch}`), null;
    FB(`[SeccompFilter] Looking for apply-seccomp binary for architecture: ${A}`);
    let Q = QEB(BEB(require("url").pathToFileURL(__filename).href)),
        B = ii("vendor", "seccomp", A, "apply-seccomp"),
        G = [ii(Q, B), ii(Q, "..", "..", B), ii(Q, "..", B)];
    for (let Z of G)
        if (An1.existsSync(Z)) return FB(`[SeccompFilter] Found apply-seccomp binary: ${Z} (${A})`), Z;
    return FB(`[SeccompFilter] apply-seccomp binary not found in any expected location (${A})`), null
}
