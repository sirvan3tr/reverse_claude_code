async function pDB() {
    let A = gYA(),
        Q = `${A}.bak`;
    try {
        let {
            code: B
        } = await WQ("defaults", ["export", "com.apple.Terminal", A]);
        if (B !== 0) return null;
        if (jA().existsSync(A)) return await WQ("defaults", ["export", "com.apple.Terminal", Q]), DB3(Q), Q;
        return null
    } catch (B) {
        return t(B instanceof Error ? B : Error(String(B))), null
    }
}
