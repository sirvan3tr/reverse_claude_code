function ry2(A) {
    let Q = A.toLowerCase().trim();
    if (Q === "continue") return !0;
    return /\b(keep going|go on)\b/.test(Q)
}

