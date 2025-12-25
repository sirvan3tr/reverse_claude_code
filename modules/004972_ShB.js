var ShB = U((RhG, PhB) => {
    var yO3 = Zz(),
        vO3 = HR(),
        kO3 = (A, Q, B) => {
            let G = null,
                Z = null,
                Y = null;
            try {
                Y = new vO3(Q, B)
            } catch (J) {
                return null
            }
            return A.forEach((J) => {
                if (Y.test(J)) {
                    if (!G || Z.compare(J) === 1) G = J, Z = new yO3(G, B)
                }
            }), G
        };
    PhB.exports = kO3
});
