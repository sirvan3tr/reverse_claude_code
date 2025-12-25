function N85(A) {
    if (!A || typeof A === "string") return !1;
    return A.some((Q) => Q.type === "image")
}
