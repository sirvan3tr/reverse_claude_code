async function E1A() {
    if (YW()) return;
    try {
        let A = Vi(!0),
            Q = await Ig();
        if (Q) await Q.updateUserAsync(A)
    } catch (A) {
        t(A instanceof Error ? A : Error(`Statsig: Force refresh failed: ${A}`))
    }
}

