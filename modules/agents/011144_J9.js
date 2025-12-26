function _J9(A) {
    if (Z_(A)) return "Built-in";
    if (IX1(A)) return `Plugin: ${A.plugin||"Unknown"}`;
    let Q = MJ9(A.source),
        B = A.filename || A.agentType;
    return nd(Q, `${B}.md`)
}

