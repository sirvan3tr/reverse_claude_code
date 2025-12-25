function ut8() {
    if (!process.stdout.isTTY) return !1;
    if (process.env.WT_SESSION) return !1;
    if (process.env.ConEmuANSI || process.env.ConEmuPID || process.env.ConEmuTask) return !0;
    let A = tNA.coerce(process.env.TERM_PROGRAM_VERSION);
    if (!A) return !1;
    if (process.env.TERM_PROGRAM === "ghostty") return tNA.gte(A, "1.2.0");
    if (process.env.TERM_PROGRAM === "iTerm.app") return tNA.gte(A, "3.6.6");
    return !1
}

