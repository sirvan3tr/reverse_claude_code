async function OW1() {
    let A = process.argv.includes("-p") || process.argv.includes("--print");
    if (cvA()) return !1;
    if (!await $X("auto_migrate_to_native")) return !1;
    if (F0(!1) || !1 || A || F0(process.env.DISABLE_AUTO_MIGRATE_TO_NATIVE)) return !1;
    if (b1().installMethod === "native") return !1;
    return !0
}
