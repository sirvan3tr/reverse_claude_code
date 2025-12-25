var ttQ = U((j9G, stQ) => {
    var xT8 = aE(),
        yT8 = RM(),
        vT8 = (A, Q, B) => {
            let G = null,
                Z = null,
                Y = null;
            try {
                Y = new yT8(Q, B)
            } catch (J) {
                return null
            }
            return A.forEach((J) => {
                if (Y.test(J)) {
                    if (!G || Z.compare(J) === 1) G = J, Z = new xT8(G, B)
                }
            }), G
        };
    stQ.exports = vT8
});
