async function wc9() {
    if (process.platform !== "darwin" || Kp0) return;
    Kp0 = !0;
    let A = VuA();
    if (A.mode !== "builtin" || DG()) return;
    let Q = A.command;
    if (!(await WQ("codesign", ["-vv", "-d", Q], {
            preserveOutputOnError: !1
        })).stdout.split(`
`).find((Z) => Z.includes("linker-signed"))) return;
    try {
        let Z = await WQ("codesign", ["--sign", "-", "--force", "--preserve-metadata=entitlements,requirements,flags,runtime", Q]);
        if (Z.code !== 0) t(Error(`Failed to sign ripgrep: ${Z.stdout} ${Z.stderr}`));
        let Y = await WQ("xattr", ["-d", "com.apple.quarantine", Q]);
        if (Y.code !== 0) t(Error(`Failed to remove quarantine: ${Y.stdout} ${Y.stderr}`))
    } catch (Z) {
        t(Z)
    }
}
