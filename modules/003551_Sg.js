var Sg = O(() => {
    G3();
    yi1 = l(oj(), 1), WA1 = kQ() === "macos" ? "opt" : "alt", SB3 = kQ() !== "windows" || (Ae() ? yi1.default.satisfies(process.versions.bun, ">=1.2.23") : yi1.default.satisfies(process.versions.node, ">=22.17.0 <23.0.0 || >=24.2.0")), jC = !SB3 ? {
        displayText: `${WA1}+m`,
        check: (A, Q) => Q.meta && (A === "m" || A === "M")
    } : {
        displayText: "shift+tab",
        check: (A, Q) => Q.tab && Q.shift
    }, W0A = kQ() === "windows" ? {
        displayText: `${WA1}+v`,
        check: (A, Q) => Q.meta && (A === "v" || A === "V")
    } : {
        displayText: "ctrl+v",
        check: (A, Q) => Q.ctrl && (A === "v" || A === "V")
    }, KA1 = {
        displayText: `${WA1}+p`,
        check: (A, Q) => Q.meta && (A === "p" || A === "P")
    }, VA1 = {
        displayText: `${WA1}+t`,
        check: (A, Q) => Q.meta && (A === "t" || A === "T")
    }, vi1 = {
        "†": "alt+t",
        π: "alt+p"
    }
});

