function sa5(A, Q) {
    let B = jA(),
        G = `${A}.tmp.${process.pid}.${Date.now()}`;
    try {
        B.writeFileSync(G, JSON.stringify(Q, null, 2), {
            encoding: "utf8",
            flush: !0
        }), B.renameSync(G, A)
    } catch (Z) {
        try {
            if (B.existsSync(G)) B.unlinkSync(G)
        } catch {}
        throw Z
    }
}
