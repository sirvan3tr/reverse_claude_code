function rvA(A, Q) {
    return {
        id: `file-${A}`,
        displayText: A,
        metadata: Q !== void 0 ? {
            score: Q
        } : void 0
    }
}
