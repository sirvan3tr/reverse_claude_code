var PcA = U((UWQ) => {
    Object.defineProperty(UWQ, "__esModule", {
        value: !0
    });
    UWQ.StableID = void 0;
    var ay4 = A$A(),
        oy4 = jE(),
        CWQ = $h(),
        ry4 = jcA(),
        TcA = {};
    UWQ.StableID = {
        get: (A) => {
            if (TcA[A] == null) {
                let Q = sy4(A);
                if (Q == null) Q = (0, ry4.getUUID)(), zWQ(Q, A);
                TcA[A] = Q
            }
            return TcA[A]
        },
        setOverride: (A, Q) => {
            TcA[Q] = A, zWQ(A, Q)
        }
    };

    function $WQ(A) {
        return `statsig.stable_id.${(0,ay4._getStorageKey)(A)}`
    }

    function zWQ(A, Q) {
        let B = $WQ(Q);
        try {
            (0, CWQ._setObjectInStorage)(B, A)
        } catch (G) {
            oy4.Log.warn("Failed to save StableID")
        }
    }

    function sy4(A) {
        let Q = $WQ(A);
        return (0, CWQ._getObjectFromStorage)(Q)
    }
});
