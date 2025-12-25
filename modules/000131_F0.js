function F0(A) {
    if (!A) return !1;
    if (typeof A === "boolean") return A;
    let Q = A.toLowerCase().trim();
    return ["1", "true", "yes", "on"].includes(Q)
}

