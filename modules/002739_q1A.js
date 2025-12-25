var q1A = U((e2G, nsQ) => {
    var isQ = aE(),
        Vj8 = (A, Q, B = !1) => {
            if (A instanceof isQ) return A;
            try {
                return new isQ(A, Q)
            } catch (G) {
                if (!B) return null;
                throw G
            }
        };
    nsQ.exports = Vj8
});
