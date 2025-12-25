function FY7() {
    if (!DG() || typeof Bun > "u" || !Bun.embeddedFiles) return null;
    for (let A of Bun.embeddedFiles) {
        let Q = A.name;
        if (Q && Q.endsWith("resvg.wasm")) return A
    }
    return null
}
