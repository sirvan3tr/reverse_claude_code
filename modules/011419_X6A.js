function X6A(A) {
    let Q = jA(),
        B = nI9(),
        G = `${B}.${fZ7(8).toString("hex")}.tmp`;
    try {
        let Z = vQ();
        if (!Q.existsSync(Z)) Q.mkdirSync(Z);
        let Y = JSON.stringify(A, null, 2);
        Q.writeFileSync(G, Y, {
            encoding: "utf-8",
            mode: 384,
            flush: !0
        }), Q.renameSync(G, B), k(`Stats cache saved successfully (lastComputedDate: ${A.lastComputedDate})`)
    } catch (Z) {
        t(Z);
        try {
            if (Q.existsSync(G)) Q.unlinkSync(G)
        } catch {}
    }
}

