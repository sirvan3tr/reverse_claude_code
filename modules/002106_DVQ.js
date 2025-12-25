function DVQ(A) {
    if (x4() === "foundry") return;
    let Q = A.toLowerCase();
    if (Q.includes("claude-sonnet-4-5") && Q.includes("[1m]")) return "Sonnet 4.5 (with 1M context)";
    if (Q.includes("claude-sonnet-4-5")) return "Sonnet 4.5";
    if (Q.includes("claude-sonnet-4") && Q.includes("[1m]")) return "Sonnet 4 (with 1M context)";
    if (Q.includes("claude-sonnet-4")) return "Sonnet 4";
    if (Q.includes("claude-opus-4-5")) return "Opus 4.5";
    if (Q.includes("claude-opus-4-1")) return "Opus 4.1";
    if (Q.includes("claude-opus-4")) return "Opus 4";
    if (Q.includes("claude-3-7-sonnet")) return "Claude 3.7 Sonnet";
    if (Q.includes("claude-3-5-sonnet")) return "Claude 3.5 Sonnet";
    if (Q.includes("claude-haiku-4-5")) return "Haiku 4.5";
    if (Q.includes("claude-3-5-haiku")) return "Claude 3.5 Haiku";
    return
}
