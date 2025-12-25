function Vv() {
    if (QKB.default.stdout) return !0;
    let A = process.env.TERM_PROGRAM;
    if (A && tt8.includes(A)) return !0;
    if (process.env.TERM?.includes("kitty")) return !0;
    return !1
}
