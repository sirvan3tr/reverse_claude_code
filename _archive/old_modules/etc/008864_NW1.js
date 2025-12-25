function NW1() {
    let A = kQ();
    if (A !== "macos" && A !== "linux" && A !== "wsl") return !1;
    let Q = process.execPath || process.argv[0] || "";
    if (Q.includes("/Caskroom/")) return k(`Detected Homebrew cask installation: ${Q}`), !0;
    return !1
}
