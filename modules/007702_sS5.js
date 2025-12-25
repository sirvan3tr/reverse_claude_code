async function sS5() {
    try {
        if (DQ.terminal !== "Apple_Terminal") return !1;
        let Q = (await WQ("osascript", ["-e", 'tell application "Terminal" to name of current settings of front window'])).stdout.trim();
        if (!Q) return !1;
        let B = await WQ("defaults", ["export", "com.apple.Terminal", "-"]);
        if (B.code !== 0) return !1;
        let Y = Bj2.default.parse(B.stdout)?.["Window Settings"]?.[Q];
        if (!Y) return !1;
        return Y.Bell === !1
    } catch (A) {
        return t(A instanceof Error ? A : Error(String(A))), !1
    }
}
