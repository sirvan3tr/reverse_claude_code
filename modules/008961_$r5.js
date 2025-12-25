async function $r5() {
    if (z$0) return null;
    if (fW1) return fW1;
    if (DG()) try {
        return fW1 = new(await Promise.resolve().then(() => (E$0(), F$0))).FileIndex, fW1
    } catch (A) {
        return z$0 = !0, k(`[FileIndex] Rust module unavailable, falling back to Fuse.js: ${A instanceof Error?A.message:String(A)}`), t(A), null
    } else return z$0 = !0, k("[FileIndex] Not in bundled mode, using Fuse.js fallback"), null
}
