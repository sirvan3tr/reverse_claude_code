var w70 = U((o6Z, ZB2) => {
    var vWA = nD();

    function t15(A, Q, B, G) {
        vWA.open(A, "r+", (Z, Y) => {
            if (Z) return G(Z);
            vWA.futimes(Y, Q, B, (J) => {
                vWA.close(Y, (X) => {
                    if (G) G(J || X)
                })
            })
        })
    }

    function e15(A, Q, B) {
        let G = vWA.openSync(A, "r+");
        return vWA.futimesSync(G, Q, B), vWA.closeSync(G)
    }
    ZB2.exports = {
        utimesMillis: t15,
        utimesMillisSync: e15
    }
});
