var ejA = U((OsB) => {
    Object.defineProperty(OsB, "__esModule", {
        value: !0
    });
    var Q30 = ojA();
    class LsB extends Error {
        constructor(A, Q, B, G) {
            super(G || `can't resolve reference ${B} from id ${Q}`);
            this.missingRef = (0, Q30.resolveUrl)(A, Q, B), this.missingSchema = (0, Q30.normalizeId)((0, Q30.getFullPath)(A, this.missingRef))
        }
    }
    OsB.default = LsB
});
