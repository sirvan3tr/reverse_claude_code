async function fJ7() {
    if (DG()) {
        let A = await WQ("which", ["claude"]);
        if (A.code === 0 && A.stdout) return A.stdout.trim();
        if (jA().existsSync(eb(K6A(), ".local/bin/claude"))) return eb(K6A(), ".local/bin/claude");
        return "native"
    }
    try {
        return process.argv[0] || "unknown"
    } catch {
        return "unknown"
    }
}

