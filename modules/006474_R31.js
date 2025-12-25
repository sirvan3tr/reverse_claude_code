async function R31(A) {
    try {
        let Q = await WQ("git", ["-C", A, "rev-parse", "HEAD"]);
        if (Q.code === 0 && Q.stdout) return Q.stdout.trim();
        return
    } catch (Q) {
        k(`Failed to get git commit SHA from ${A}: ${Q}`);
        return
    }
}

