var NU0 = O(() => {
    e2();
    Xg();
    FQ();
    c1();
    V2();
    NZA();
    Ki();
    Zo2 = l(Go2(), 1), CA7 = {
        production: "LKJN8LsLERHEOXkw487o7qCTFOrGPimI",
        development: "b64sf1kxwDGe1PiSAlv5ixuH0f509RKK"
    };
    Yo2 = W0(async () => {
        if (!await UA7()) return null;
        try {
            return KK1 = new Zo2.Analytics({
                writeKey: $A7()
            }), process.on("beforeExit", async () => {
                await KK1?.closeAndFlush()
            }), process.on("exit", () => {
                KK1?.closeAndFlush()
            }), KK1
        } catch (Q) {
            return t(Q instanceof Error ? Q : Error(String(Q))), null
        }
    })
});

