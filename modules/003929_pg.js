function pg(A, Q) {
    let B = rn1(A, Q);
    if (!F11(B)) return null;
    try {
        let G = y63(B, "utf-8"),
            Z = f63.safeParse(JSON.parse(G));
        if (!Z.success) return k(`[Tasks] Task ${Q} failed schema validation: ${Z.error.message}`), null;
        return Z.data
    } catch (G) {
        return k(`[Tasks] Failed to read task ${Q}: ${G instanceof Error?G.message:String(G)}`), t(G instanceof Error ? G : Error(String(G))), null
    }
}

