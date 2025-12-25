async function XW7() {
    let A = jA(),
        Q = YW7(vQ(), "magic-docs", "prompt.md");
    if (A.existsSync(Q)) try {
        return A.readFileSync(Q, {
            encoding: "utf-8"
        })
    } catch {}
    return JW7()
}

