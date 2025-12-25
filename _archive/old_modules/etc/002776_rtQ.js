var rtQ = U((_9G, otQ) => {
    var TT8 = aE(),
        PT8 = RM(),
        ST8 = (A, Q, B) => {
            let G = null,
                Z = null,
                Y = null;
            try {
                Y = new PT8(Q, B)
            } catch (J) {
                return null
            }
            return A.forEach((J) => {
                if (Y.test(J)) {
                    if (!G || Z.compare(J) === -1) G = J, Z = new TT8(G, B)
                }
            }), G
        };
    otQ.exports = ST8
});
