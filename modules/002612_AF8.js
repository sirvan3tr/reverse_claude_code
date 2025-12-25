function AF8(A) {
    let Q = x4();
    if (Q === "foundry") return !0;
    if (Q === "firstParty") return !A.includes("claude-3-");
    return A.includes("claude-opus-4") || A.includes("claude-sonnet-4")
}

