var v5A = U((z7Q) => {
    Object.defineProperty(z7Q, "__esModule", {
        value: !0
    });
    var E7Q = aq(),
        D$4 = (A, Q) => {
            let B = (G) => {
                if (G.type === "pagehide" || E7Q.WINDOW.document.visibilityState === "hidden") {
                    if (A(G), Q) removeEventListener("visibilitychange", B, !0), removeEventListener("pagehide", B, !0)
                }
            };
            if (E7Q.WINDOW.document) addEventListener("visibilitychange", B, !0), addEventListener("pagehide", B, !0)
        };
    z7Q.onHidden = D$4
});
