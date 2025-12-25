async function TH0() {
    let A = jA(),
        Q = IT2(vQ(), "session-memory", "config", "template.md");
    if (A.existsSync(Q)) try {
        return A.readFileSync(Q, {
            encoding: "utf-8"
        })
    } catch (B) {
        t(B instanceof Error ? B : Error(`Failed to load custom session memory template: ${B}`))
    }
    return Fy5
}
