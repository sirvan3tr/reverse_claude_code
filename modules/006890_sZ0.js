async function sZ0() {
    if (K72) return;
    if (K72 = !0, rZ0() !== null) return;
    try {
        let A = await Promise.resolve().then(() => (W72(), I72));
        V72 = A.ColorDiff, H72 = A.ColorFile, D72 = A.getSyntaxTheme
    } catch (A) {
        k(`[ColorDiff] Rust module unavailable, falling back to JS: ${A instanceof Error?A.message:String(A)}`)
    }
}

