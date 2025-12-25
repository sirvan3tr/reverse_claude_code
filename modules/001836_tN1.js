var tN1 = U((p6Q) => {
    Object.defineProperty(p6Q, "__esModule", {
        value: !0
    });
    var LW4 = CQ();

    function OW4(A, Q, B = () => {}) {
        let G;
        try {
            G = A()
        } catch (Z) {
            throw Q(Z), B(), Z
        }
        return MW4(G, Q, B)
    }

    function MW4(A, Q, B) {
        if (LW4.isThenable(A)) return A.then((G) => {
            return B(), G
        }, (G) => {
            throw Q(G), B(), G
        });
        return B(), A
    }
    p6Q.handleCallbackErrors = OW4
});
