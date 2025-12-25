function sI1(A) {
    let Q = jA(),
        B = rI1();
    try {
        Q.writeFileSync(B, A, {
            encoding: "utf-8",
            flush: !0
        });
        let G = yC0(B);
        if (G === null) return null;
        if (G.endsWith(`
`) && !G.endsWith(`

`)) return G.slice(0, -1);
        return G
    } finally {
        try {
            if (Q.existsSync(B)) Q.unlinkSync(B)
        } catch {}
    }
}
