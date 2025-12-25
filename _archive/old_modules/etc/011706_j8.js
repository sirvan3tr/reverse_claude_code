async function j8(A = 0, Q = "other", B) {
    process.exitCode = A, _J7();
    try {
        let {
            executeSessionEndHooks: G
        } = await Promise.resolve().then(() => (VL(), JK9));
        await G(Q, B)
    } catch {}
    try {
        let G = (async () => {
            try {
                await HP0()
            } catch {}
        })();
        await Promise.race([G, new Promise((Z, Y) => setTimeout(() => Y(Error("Cleanup timeout")), 2000))]), await kp1(), process.exit(A)
    } catch {
        await kp1(), process.exit(A)
    }
}
