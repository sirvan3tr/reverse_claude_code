var SjA = U((oiB) => {
    Object.defineProperty(oiB, "__esModule", {
        value: !0
    });
    var G80 = _jA();
    class aiB extends Error {
        constructor(A, Q, B, G) {
            super(G || `can't resolve reference ${B} from id ${Q}`);
            this.missingRef = (0, G80.resolveUrl)(A, Q, B), this.missingSchema = (0, G80.normalizeId)((0, G80.getFullPath)(A, this.missingRef))
        }
    }
    oiB.default = aiB
});
