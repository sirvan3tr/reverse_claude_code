function lKA(A, Q) {
    UW(A, Q, (B) => {
        if (B.status !== "running") return B;
        return B.abortController?.abort(), B.unregisterCleanup?.(), {
            ...B,
            status: "killed",
            endTime: Date.now()
        }
    })
}

