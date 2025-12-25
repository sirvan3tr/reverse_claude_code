async function aD9(A, Q, B) {
    if (!oG()) return "File rewinding is not enabled for the SDK.";
    if (!K71(Q.fileHistory, A)) return `No file checkpoint found for message ${A}`;
    try {
        await kPA((G) => B((Z) => ({
            ...Z,
            fileHistory: G(Z.fileHistory)
        })), A)
    } catch (G) {
        return `Failed to rewind file: ${G.message}`
    }
    return
}

