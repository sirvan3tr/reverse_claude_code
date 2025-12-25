function Qn1() {
    let A = GEB();
    if (!A) return FB(`[SeccompFilter] Cannot find pre-generated BPF filter: unsupported architecture ${process.arch}`), null;
    FB(`[SeccompFilter] Detected architecture: ${A}`);
    let Q = QEB(BEB(require("url").pathToFileURL(__filename).href)),
        B = ii("vendor", "seccomp", A, "unix-block.bpf"),
        G = [ii(Q, B), ii(Q, "..", "..", B), ii(Q, "..", B)];
    for (let Z of G)
        if (An1.existsSync(Z)) return FB(`[SeccompFilter] Found pre-generated BPF filter: ${Z} (${A})`), Z;
    return FB(`[SeccompFilter] Pre-generated BPF filter not found in any expected location (${A})`), null
}
