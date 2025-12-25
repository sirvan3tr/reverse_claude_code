var y5A = U((D7Q) => {
    Object.defineProperty(D7Q, "__esModule", {
        value: !0
    });
    var H7Q = aq(),
        J$4 = W7Q(),
        X$4 = FpA(),
        I$4 = TCA(),
        W$4 = (A, Q) => {
            let B = I$4.getNavigationEntry(),
                G = "navigate";
            if (B)
                if (H7Q.WINDOW.document && H7Q.WINDOW.document.prerendering || X$4.getActivationStart() > 0) G = "prerender";
                else G = B.type.replace(/_/g, "-");
            return {
                name: A,
                value: typeof Q > "u" ? -1 : Q,
                rating: "good",
                delta: 0,
                entries: [],
                id: J$4.generateUniqueID(),
                navigationType: G
            }
        };
    D7Q.initMetric = W$4
});
