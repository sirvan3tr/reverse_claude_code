var T70 = U((n22) => {
    Object.defineProperty(n22, "__esModule", {
        value: !0
    });
    n22.childDepType = n22.depTypeGreater = n22.DepType = void 0;
    var T6;
    (function(A) {
        A[A.PROD = 0] = "PROD", A[A.DEV = 1] = "DEV", A[A.OPTIONAL = 2] = "OPTIONAL", A[A.DEV_OPTIONAL = 3] = "DEV_OPTIONAL", A[A.ROOT = 4] = "ROOT"
    })(T6 = n22.DepType || (n22.DepType = {}));
    var iQ5 = (A, Q) => {
        switch (Q) {
            case T6.DEV:
                switch (A) {
                    case T6.OPTIONAL:
                    case T6.PROD:
                    case T6.ROOT:
                        return !0;
                    case T6.DEV:
                    case T6.DEV_OPTIONAL:
                    default:
                        return !1
                }
            case T6.DEV_OPTIONAL:
                switch (A) {
                    case T6.OPTIONAL:
                    case T6.PROD:
                    case T6.ROOT:
                    case T6.DEV:
                        return !0;
                    case T6.DEV_OPTIONAL:
                    default:
                        return !1
                }
            case T6.OPTIONAL:
                switch (A) {
                    case T6.PROD:
                    case T6.ROOT:
                        return !0;
                    case T6.OPTIONAL:
                    case T6.DEV:
                    case T6.DEV_OPTIONAL:
                    default:
                        return !1
                }
            case T6.PROD:
                switch (A) {
                    case T6.ROOT:
                        return !0;
                    case T6.PROD:
                    case T6.OPTIONAL:
                    case T6.DEV:
                    case T6.DEV_OPTIONAL:
                    default:
                        return !1
                }
            case T6.ROOT:
                switch (A) {
                    case T6.ROOT:
                    case T6.PROD:
                    case T6.OPTIONAL:
                    case T6.DEV:
                    case T6.DEV_OPTIONAL:
                    default:
                        return !1
                }
            default:
                return !1
        }
    };
    n22.depTypeGreater = iQ5;
    var nQ5 = (A, Q) => {
        if (Q === T6.ROOT) throw Error("Something went wrong, a child dependency can't be marked as the ROOT");
        switch (A) {
            case T6.ROOT:
                return Q;
            case T6.PROD:
                if (Q === T6.OPTIONAL) return T6.OPTIONAL;
                return T6.PROD;
            case T6.OPTIONAL:
                return T6.OPTIONAL;
            case T6.DEV_OPTIONAL:
                return T6.DEV_OPTIONAL;
            case T6.DEV:
                if (Q === T6.OPTIONAL) return T6.DEV_OPTIONAL;
                return T6.DEV
        }
    };
    n22.childDepType = nQ5
});
