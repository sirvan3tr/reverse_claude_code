function fs5(A) {
    let Q = A.match(/(\d+)\s+files?\s+changed(?:,\s+(\d+)\s+insertions?\(\+\))?(?:,\s+(\d+)\s+deletions?\(-\))?/);
    if (!Q) return null;
    return {
        filesCount: parseInt(Q[1] ?? "0", 10),
        linesAdded: parseInt(Q[2] ?? "0", 10),
        linesRemoved: parseInt(Q[3] ?? "0", 10)
    }
}
