async function Jo2(A) {
    let Q = await Yo2();
    if (!Q) return;
    try {
        let B = LU0(),
            G = Y3(),
            Z = {
                anonymousId: B,
                traits: A
            };
        if (G) {
            let Y = Vi(!0);
            Z.userId = Y.userID
        }
        Q.identify(Z)
    } catch (B) {
        t(B instanceof Error ? B : Error(String(B)))
    }
}
