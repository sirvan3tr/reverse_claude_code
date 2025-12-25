function LE1(A, {
    suffix: Q = "nodejs"
} = {}) {
    if (typeof A !== "string") throw TypeError(`Expected a string, got ${typeof A}`);
    if (Q) A += `-${Q}`;
    if (qE1.platform === "darwin") return fq9(A);
    if (qE1.platform === "win32") return hq9(A);
    return gq9(A)
}
