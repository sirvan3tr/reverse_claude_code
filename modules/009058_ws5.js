async function ws5(A, Q) {
    try {
        if (cW1) cW1.abort();
        return cW1 = new AbortController, await ac2(A, Q, cW1.signal)
    } catch {
        return n("tengu_shell_completion_failed", {}), []
    }
}

