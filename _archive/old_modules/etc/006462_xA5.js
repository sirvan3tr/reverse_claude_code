async function xA5(A) {
    try {
        let Q = await g6("git", ["rev-parse", "HEAD"], {
            cwd: A
        });
        if (Q.code === 0 && Q.stdout) return Q.stdout.trim();
        return null
    } catch {
        return null
    }
}
