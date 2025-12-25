function Vu5(A) {
    let Q = x4();
    if (Q === "foundry" || Q === "firstParty") return !A.toLowerCase().includes("claude-3-");
    let B = A.toLowerCase();
    return B.includes("sonnet-4") || B.includes("opus-4")
}

