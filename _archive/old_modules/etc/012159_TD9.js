function TD9() {
    if (b1().opus45MigrationComplete) return;
    let Q = x4(),
        B = CqA() || $qA();
    if (Q !== "firstParty" || !B) {
        d0((Z) => ({
            ...Z,
            opus45MigrationComplete: !0
        }));
        return
    }
    if (zQ()?.model !== void 0) nB("userSettings", {
        model: void 0
    });
    d0((Z) => ({
        ...Z,
        opus45MigrationComplete: !0
    }))
}
