function HH1(A, Q) {
    return A.filter((B) => B.mcpErrorMetadata?.severity === Q)
}
