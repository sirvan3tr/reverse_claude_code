var ThB = U((MhG, jhB) => {
    var PO3 = Zz(),
        SO3 = HR(),
        xO3 = (A, Q, B) => {
            let G = null,
                Z = null,
                Y = null;
            try {
                Y = new SO3(Q, B)
            } catch (J) {
                return null
            }
            return A.forEach((J) => {
                if (Y.test(J)) {
                    if (!G || Z.compare(J) === -1) G = J, Z = new PO3(G, B)
                }
            }), G
        };
    jhB.exports = xO3
});
