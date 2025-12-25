function W50(A) {
    return A.session_context.outcomes?.find((B) => B.type === "git_repository")?.git_info?.branches[0]
}
