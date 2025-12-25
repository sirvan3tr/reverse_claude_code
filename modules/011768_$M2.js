function $M2() {
    if (!D6A()) return;
    try {
        LD1(), TFA()
    } catch (A) {
        t(A instanceof Error ? A : Error(`GrowthBook: Force refresh failed: ${A}`))
    }
}

