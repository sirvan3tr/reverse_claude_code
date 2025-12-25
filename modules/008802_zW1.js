function zW1(A) {
    let Q = jA(),
        B = 0;
    if (!Q.existsSync(A)) return 0;
    try {
        let G = Q.readdirStringSync(A).filter((Z) => Z.endsWith(".lock"));
        for (let Z of G) {
            let Y = Kp2(A, Z);
            if (!hvA(Y)) try {
                Q.unlinkSync(Y), B++, k(`Cleaned up stale lock: ${Z}`)
            } catch {}
        }
    } catch (G) {
        t(G instanceof Error ? G : Error(`Failed to cleanup stale locks: ${G}`))
    }
    return B
}
