async function TX9(A) {
    try {
        return (await J6A.readdir(A, {
            withFileTypes: !0
        })).filter((B) => B.isFile() && B.name.endsWith(".md")).map((B) => {
            return vs.basename(B.name, ".md")
        })
    } catch (Q) {
        let B = Q instanceof Error ? Q.message : String(Q);
        return k(`Failed to read plugin components from ${A}: ${B}`, {
            level: "error"
        }), t(Q instanceof Error ? Q : Error(`Failed to read plugin components: ${B}`)), []
    }
}
