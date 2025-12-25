function zv2(A, Q) {
    A.setInProgressToolUseIDs((B) => new Set([...B].filter((G) => G !== Q)))
}

