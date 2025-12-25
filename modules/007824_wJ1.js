function wJ1(A) {
    if (A.type !== "hook_success" && A.type !== "hook_non_blocking_error") return !1;
    return A.hookEvent === "SessionStart"
}

