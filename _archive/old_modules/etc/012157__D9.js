function _D9() {
    if (b1().sonnet45MigrationComplete) return;
    if (x4() !== "firstParty") {
        d0((G) => ({
            ...G,
            sonnet45MigrationComplete: !0
        }));
        return
    }
    if (zQ()?.model !== void 0) {
        nB("userSettings", {
            model: void 0
        });
        let G = Date.now();
        d0((Z) => ({
            ...Z,
            sonnet45MigrationComplete: !0,
            sonnet45MigrationTimestamp: G
        }))
    } else d0((G) => ({
        ...G,
        sonnet45MigrationComplete: !0
    }))
}
