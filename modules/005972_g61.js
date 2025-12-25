var g61 = U((NsB) => {
    Object.defineProperty(NsB, "__esModule", {
        value: !0
    });
    class qsB extends Error {
        constructor(A) {
            super("validation failed");
            this.errors = A, this.ajv = this.validation = !0
        }
    }
    NsB.default = qsB
});
