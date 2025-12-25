function Xi2(A, Q, B) {
    return A.filter((G) => G.type === "progress" && G.data.type === "hook_progress" && G.data.hookEvent === B && G.parentToolUseID === Q).length
}

