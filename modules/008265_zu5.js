function zu5({
    diffStatsForRestore: A
}) {
    if (A === void 0) return;
    if (!A.filesChanged || !A.filesChanged[0]) return g0.createElement(C, {
        dimColor: !0
    }, "The code has not changed (nothing will be restored).");
    let Q = A.filesChanged.length,
        B = "";
    if (Q === 1) B = bHA.basename(A.filesChanged[0] || "");
    else if (Q === 2) {
        let G = bHA.basename(A.filesChanged[0] || ""),
            Z = bHA.basename(A.filesChanged[1] || "");
        B = `${G} and ${Z}`
    } else B = `${bHA.basename(A.filesChanged[0]||"")} and ${A.filesChanged.length-1} other files`;
    return g0.createElement(g0.Fragment, null, g0.createElement(C, {
        dimColor: !0
    }, "The code will be restored", " ", g0.createElement(Sv2, {
        diffStats: A
    }), " in ", B, "."))
}

