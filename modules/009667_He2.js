function He2(A, Q) {
    if (Q) return A ? `agent:builtin:${A}` : "agent:default";
    else return "agent:custom"
}

