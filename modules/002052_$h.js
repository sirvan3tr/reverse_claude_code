var $h = U((eIQ) => {
    Object.defineProperty(eIQ, "__esModule", {
        value: !0
    });
    eIQ._setObjectInStorage = eIQ._getObjectFromStorage = eIQ.Storage = void 0;
    var Oy4 = jE(),
        My4 = re(),
        B$A = {},
        JM1 = {
            isReady: () => !0,
            isReadyResolver: () => null,
            getProviderName: () => "InMemory",
            getItem: (A) => B$A[A] ? B$A[A] : null,
            setItem: (A, Q) => {
                B$A[A] = Q
            },
            removeItem: (A) => {
                delete B$A[A]
            },
            getAllKeys: () => Object.keys(B$A)
        },
        qcA = null;
    try {
        let A = (0, My4._getWindowSafe)();
        if (A && A.localStorage && typeof A.localStorage.getItem === "function") qcA = {
            isReady: () => !0,
            isReadyResolver: () => null,
            getProviderName: () => "LocalStorage",
            getItem: (Q) => A.localStorage.getItem(Q),
            setItem: (Q, B) => A.localStorage.setItem(Q, B),
            removeItem: (Q) => A.localStorage.removeItem(Q),
            getAllKeys: () => Object.keys(A.localStorage)
        }
    } catch (A) {
        Oy4.Log.warn("Failed to setup localStorageProvider.")
    }
    var YM1 = qcA !== null && qcA !== void 0 ? qcA : JM1,
        Gy = YM1;

    function Ry4(A) {
        try {
            return A()
        } catch (Q) {
            if (Q instanceof Error && Q.name === "SecurityError") return eIQ.Storage._setProvider(JM1), null;
            throw Q
        }
    }
    eIQ.Storage = {
        isReady: () => Gy.isReady(),
        isReadyResolver: () => Gy.isReadyResolver(),
        getProviderName: () => Gy.getProviderName(),
        getItem: (A) => Ry4(() => Gy.getItem(A)),
        setItem: (A, Q) => Gy.setItem(A, Q),
        removeItem: (A) => Gy.removeItem(A),
        getAllKeys: () => Gy.getAllKeys(),
        _setProvider: (A) => {
            YM1 = A, Gy = A
        },
        _setDisabled: (A) => {
            if (A) Gy = JM1;
            else Gy = YM1
        }
    };

    function _y4(A) {
        let Q = eIQ.Storage.getItem(A);
        return JSON.parse(Q !== null && Q !== void 0 ? Q : "null")
    }
    eIQ._getObjectFromStorage = _y4;

    function jy4(A, Q) {
        eIQ.Storage.setItem(A, JSON.stringify(Q))
    }
    eIQ._setObjectInStorage = jy4
});
