function $N(A) {
    if (A.includes("claude-opus-4-5")) return "claude-opus-4-5";
    if (A.includes("claude-opus-4-1")) return "claude-opus-4-1";
    if (A.includes("claude-opus-4")) return "claude-opus-4";
    let Q = A.match(/(claude-(\d+-\d+-)?\w+)/);
    if (Q && Q[1]) return Q[1];
    return A
}
