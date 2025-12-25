var xdA = U((g6Q) => {
    Object.defineProperty(g6Q, "__esModule", {
        value: !0
    });
    var h6Q = CQ(),
        IW4 = cx();

    function WW4(A) {
        return (A || IW4.getCurrentHub()).getScope().getTransaction()
    }
    var KW4 = h6Q.extractTraceparentData;
    g6Q.stripUrlQueryAndFragment = h6Q.stripUrlQueryAndFragment;
    g6Q.extractTraceparentData = KW4;
    g6Q.getActiveTransaction = WW4
});
