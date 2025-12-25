function jg5(A, Q) {
    A.setInProgressToolUseIDs((B) => new Set([...B].filter((G) => G !== Q)))
}
