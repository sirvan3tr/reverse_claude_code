function ZEB() {
    let A = Qn1();
    if (A) return FB("[SeccompFilter] Using pre-generated BPF filter"), A;
    return FB("[SeccompFilter] Pre-generated BPF filter not available for this architecture. Only x64 and arm64 are supported.", {
        level: "error"
    }), null
}

