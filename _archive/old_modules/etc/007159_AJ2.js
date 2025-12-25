function AJ2(A, Q) {
    UW(A, Q, (B) => {
        if (B.status !== "running" || !EJ0(B)) return B;
        try {
            k(`LocalBashTask ${A} kill requested`), B.shellCommand?.kill()
        } catch (G) {
            t(G instanceof Error ? G : Error(String(G)))
        }
        if (B.unregisterCleanup?.(), B.cleanupTimeoutId) clearTimeout(B.cleanupTimeoutId);
        return {
            ...B,
            status: "killed",
            shellCommand: null,
            unregisterCleanup: void 0,
            cleanupTimeoutId: void 0,
            endTime: Date.now()
        }
    })
}
