function RJ9(A) {
    if (A.source === "built-in") return "Built-in";
    let Q = MJ9(A.source);
    return nd(Q, `${A.agentType}.md`)
}

