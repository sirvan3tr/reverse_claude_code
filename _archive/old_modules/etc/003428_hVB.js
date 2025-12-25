var hVB = U((QKG, fVB) => {
    var bVB = SYA(),
        kA3 = (A, Q, B = !1) => {
            if (A instanceof bVB) return A;
            try {
                return new bVB(A, Q)
            } catch (G) {
                if (!B) return null;
                throw G
            }
        };
    fVB.exports = kA3
});
