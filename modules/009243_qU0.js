async function qU0(A, Q) {
    let B = await Yo2();
    if (!B) return;
    try {
        let G = LU0(),
            Z = Y3(),
            Y = await Wi({
                model: Q.model
            }),
            J = XiQ(Y, Q),
            X = {
                anonymousId: G,
                event: A,
                properties: J
            };
        if (Z) {
            let I = Vi(!0);
            X.userId = I.userID, X.properties.accountUuid = Z.accountUuid, X.properties.organizationUuid = Z.organizationUuid
        }
        B.track(X)
    } catch (G) {
        t(G instanceof Error ? G : Error(String(G)))
    }
}
