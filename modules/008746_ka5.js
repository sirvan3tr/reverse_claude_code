function ka5(A) {
    let Q = A.tool.userFacingName(A.input);
    if (A.tool === TL) return "Claude Code needs your approval for the plan";
    if (A.tool === vvA) return "Claude Code wants to enter plan mode";
    if (!Q || Q.trim() === "") return "Claude Code needs your attention";
    return `Claude needs your permission to use ${Q}`
}

