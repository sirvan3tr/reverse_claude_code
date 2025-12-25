async function aJ7() {
    if (!D6A()) return;
    try {
        let A = await TFA();
        if (!A) return;
        await A.refreshFeatures();
        let Q = b1().cachedGrowthBookFeatures;
        if (Q) {
            let B = {
                    ...Q
                },
                G = !1;
            for (let Z of Object.keys(Q)) {
                let Y = A.getFeatureValue(Z, void 0);
                if (Y !== void 0 && !Ze(Y, Q[Z])) B[Z] = Y, G = !0
            }
            if (G) d0((Z) => ({
                ...Z,
                cachedGrowthBookFeatures: B
            }))
        }
    } catch (A) {
        t(A instanceof Error ? A : Error(`GrowthBook: Light refresh failed: ${A}`))
    }
}

