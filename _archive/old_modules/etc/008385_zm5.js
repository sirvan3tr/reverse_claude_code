function zm5(A) {
    if (!DG() || typeof Bun > "u" || !Bun.embeddedFiles) return null;
    for (let Q of Bun.embeddedFiles) {
        let B = Q.name;
        if (B && B.endsWith(A)) return Q
    }
    return null
}
