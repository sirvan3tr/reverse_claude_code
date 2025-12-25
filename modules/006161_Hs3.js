function Hs3() {
    let A = pT0();
    if (A !== void 0) return A;
    let Q = process.env.CLAUDE_CODE_WEBSOCKET_AUTH_FILE_DESCRIPTOR;
    if (!Q) return j8A(null), null;
    let B = parseInt(Q, 10);
    if (Number.isNaN(B)) return k(`CLAUDE_CODE_WEBSOCKET_AUTH_FILE_DESCRIPTOR must be a valid file descriptor number, got: ${Q}`, {
        level: "error"
    }), j8A(null), null;
    try {
        let G = jA(),
            Z = process.platform === "darwin" || process.platform === "freebsd" ? `/dev/fd/${B}` : `/proc/self/fd/${B}`,
            Y = G.readFileSync(Z, {
                encoding: "utf8"
            }).trim();
        if (!Y) return k("File descriptor contained empty token", {
            level: "error"
        }), j8A(null), null;
        return k(`Successfully read token from file descriptor ${B}`), j8A(Y), Y
    } catch (G) {
        return k(`Failed to read token from file descriptor ${B}: ${G instanceof Error?G.message:String(G)}`, {
            level: "error"
        }), j8A(null), null
    }
}

