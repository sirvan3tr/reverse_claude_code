async function R47() {
    let A = g2A();
    if (A.length === 0) return null;
    let Q = A.sort((G, Z) => Z.content.length - G.content.length).map((G) => `${G.path}: ${G.content.length.toLocaleString()} chars`);
    return {
        type: "claudemd_files",
        severity: "warning",
        message: A.length === 1 ? `Large CLAUDE.md file detected (${A[0].content.length.toLocaleString()} chars > ${km.toLocaleString()})` : `${A.length} large CLAUDE.md files detected (each > ${km.toLocaleString()} chars)`,
        details: Q,
        currentValue: A.length,
        threshold: km
    }
}
