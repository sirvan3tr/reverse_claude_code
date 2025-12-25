async function cDB() {
    let A = ji1(),
        Q = `${A}.bak`;
    try {
        if (await WQ("defaults", ["export", "com.googlecode.iterm2", A]), jA().existsSync(A)) return jA().copyFileSync(A, Q), CB3(Q), Q;
        return null
    } catch (B) {
        return t(B instanceof Error ? B : Error(String(B))), null
    }
}
