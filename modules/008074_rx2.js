var rx2 = U((nvZ, ox2) => {
    var Mh5 = LA("fs"),
        {
            ono: GF0
        } = Ur(),
        ax2 = G_(),
        {
            ResolverError: ZF0
        } = YS();
    ox2.exports = {
        order: 100,
        canRead(A) {
            return ax2.isFileSystemPath(A.url)
        },
        read(A) {
            return new Promise((Q, B) => {
                let G;
                try {
                    G = ax2.toFileSystemPath(A.url)
                } catch (Z) {
                    B(new ZF0(GF0.uri(Z, `Malformed URI: ${A.url}`), A.url))
                }
                try {
                    Mh5.readFile(G, (Z, Y) => {
                        if (Z) B(new ZF0(GF0(Z, `Error opening file "${G}"`), G));
                        else Q(Y)
                    })
                } catch (Z) {
                    B(new ZF0(GF0(Z, `Error opening file "${G}"`), G))
                }
            })
        }
    }
});
