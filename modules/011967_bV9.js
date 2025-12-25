async function bV9(A, Q) {
    try {
        let {
            stdout: B,
            code: G
        } = await g6("git", ["remote", "get-url", "origin"], {
            cwd: A,
            preserveOutputOnError: !1
        });
        if (G !== 0 || !B) return !1;
        let Z = bBA(B.trim());
        if (!Z) return !1;
        return Z.toLowerCase() === Q.toLowerCase()
    } catch {
        return !1
    }
}

