function vO1() {
    let A = lT0();
    if (A !== void 0) return A;
    let Q = process.env.CLAUDE_CODE_API_KEY_FILE_DESCRIPTOR;
    if (!Q) return P8A(null), null;
    let B = parseInt(Q, 10);
    if (Number.isNaN(B)) return k(`CLAUDE_CODE_API_KEY_FILE_DESCRIPTOR must be a valid file descriptor number, got: ${Q}`, {
        level: "error"
    }), P8A(null), null;
    try {
        let G = jA(),
            Z = process.platform === "darwin" || process.platform === "freebsd" ? `/dev/fd/${B}` : `/proc/self/fd/${B}`,
            Y = G.readFileSync(Z, {
                encoding: "utf8"
            }).trim();
        if (!Y) return k("File descriptor contained empty API key", {
            level: "error"
        }), P8A(null), null;
        return k(`Successfully read API key from file descriptor ${B}`), P8A(Y), Y
    } catch (G) {
        return k(`Failed to read API key from file descriptor ${B}: ${G instanceof Error?G.message:String(G)}`, {
            level: "error"
        }), P8A(null), null
    }
}
