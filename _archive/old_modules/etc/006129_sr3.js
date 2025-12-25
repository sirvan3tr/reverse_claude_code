function sr3() {
    if (P81()) return;
    let A = wU.terminal || "unknown";
    d0((Q) => ({
        ...Q,
        hasIdeOnboardingBeenShown: {
            ...Q.hasIdeOnboardingBeenShown,
            [A]: !0
        }
    }))
}
