function SD9() {
    if (b1().thinkingMigrationComplete) return;
    if (zQ().alwaysThinkingEnabled !== !1) {
        d0((B) => ({
            ...B,
            thinkingMigrationComplete: !0
        }));
        return
    }
    nB("userSettings", {
        alwaysThinkingEnabled: void 0
    }), d0((B) => ({
        ...B,
        thinkingMigrationComplete: !0
    }))
}
