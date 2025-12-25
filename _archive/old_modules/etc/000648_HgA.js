var HgA = U((Yx0) => {
    Object.defineProperty(Yx0, "__esModule", {
        value: !0
    });
    Yx0.refCount = void 0;
    var jN9 = L2(),
        TN9 = H9();

    function PN9() {
        return jN9.operate(function(A, Q) {
            var B = null;
            A._refCount++;
            var G = TN9.createOperatorSubscriber(Q, void 0, void 0, void 0, function() {
                if (!A || A._refCount <= 0 || 0 < --A._refCount) {
                    B = null;
                    return
                }
                var Z = A._connection,
                    Y = B;
                if (B = null, Z && (!Y || Z === Y)) Z.unsubscribe();
                Q.unsubscribe()
            });
            if (A.subscribe(G), !G.closed) B = A.connect()
        })
    }
    Yx0.refCount = PN9
});
