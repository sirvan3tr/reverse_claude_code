var pQA = U((sfG, RfB) => {
    var MfB = Zz(),
        HL3 = (A, Q, B = !1) => {
            if (A instanceof MfB) return A;
            try {
                return new MfB(A, Q)
            } catch (G) {
                if (!B) return null;
                throw G
            }
        };
    RfB.exports = HL3
});
