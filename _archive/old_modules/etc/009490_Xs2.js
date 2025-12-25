async function Xs2() {
    if (MkA) return k("Passes: Reusing in-flight eligibility fetch"), MkA;
    let A = Y3()?.organizationUuid;
    if (!A) return null;
    return MkA = (async () => {
        try {
            let Q = await L17(),
                B = {
                    ...Q,
                    timestamp: Date.now()
                };
            return d0((G) => ({
                ...G,
                passesEligibilityCache: {
                    ...G.passesEligibilityCache,
                    [A]: B
                }
            })), k(`Passes eligibility cached for org ${A}: ${Q.eligible}`), Q
        } catch (Q) {
            return k("Failed to fetch and cache passes eligibility"), t(Q), null
        } finally {
            MkA = null
        }
    })(), MkA
}
