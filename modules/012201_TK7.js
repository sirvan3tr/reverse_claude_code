function TK7() {
    let A = DQ.platform === "win32",
        Q = _K7();
    if (A) return jK7(Q, ".local", "bin", "claude.exe").replace(/\//g, "\\");
    return "~/.local/bin/claude"
}

