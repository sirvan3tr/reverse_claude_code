var Kw2 = U((Iw2) => {
    Object.defineProperty(Iw2, "__esModule", {
        value: !0
    });
    Iw2.StatusBuilder = void 0;
    class Xw2 {
        constructor() {
            this.code = null, this.details = null, this.metadata = null
        }
        withCode(A) {
            return this.code = A, this
        }
        withDetails(A) {
            return this.details = A, this
        }
        withMetadata(A) {
            return this.metadata = A, this
        }
        build() {
            let A = {};
            if (this.code !== null) A.code = this.code;
            if (this.details !== null) A.details = this.details;
            if (this.metadata !== null) A.metadata = this.metadata;
            return A
        }
    }
    Iw2.StatusBuilder = Xw2
});
