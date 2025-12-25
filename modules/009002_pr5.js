function pr5() {
    if (!yY()) return null;
    try {
        let A = DG() ? process.execPath : process.argv[1];
        if (!A) return null;
        try {
            A = hr5(A)
        } catch {}
        if (kQ() === "windows") A = hx(A);
        return {
            cliPath: A,
            args: ["--mcp-cli"]
        }
    } catch (A) {
        return t(A instanceof Error ? A : Error(String(A))), null
    }
}

