function AI(A) {
    if (A === void 0) return !1;
    if (typeof A === "boolean") return !A;
    if (!A) return !1;
    let Q = A.toLowerCase().trim();
    return ["0", "false", "no", "off"].includes(Q)
}

