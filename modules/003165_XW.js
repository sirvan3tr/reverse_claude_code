function XW(A, Q) {
    if (A === void 0) return;
    if (Number.isInteger(A)) return;
    k(`${Q} should be an integer, got ${A}`, {
        level: "warn"
    })
}
