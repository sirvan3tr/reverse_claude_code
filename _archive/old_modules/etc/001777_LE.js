var LE = U((j2Q) => {
    Object.defineProperty(j2Q, "__esModule", {
        value: !0
    });

    function AdA(A) {
        return A && A.Math == Math ? A : void 0
    }
    var xq1 = typeof globalThis == "object" && AdA(globalThis) || typeof window == "object" && AdA(window) || typeof self == "object" && AdA(self) || typeof global == "object" && AdA(global) || function() {
        return this
    }() || {};

    function v94() {
        return xq1
    }

    function k94(A, Q, B) {
        let G = B || xq1,
            Z = G.__SENTRY__ = G.__SENTRY__ || {};
        return Z[A] || (Z[A] = Q())
    }
    j2Q.GLOBAL_OBJ = xq1;
    j2Q.getGlobalObject = v94;
    j2Q.getGlobalSingleton = k94
});
