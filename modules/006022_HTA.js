class HTA {
    constructor(A) {
        this._ajv = A !== null && A !== void 0 ? A : Dr3()
    }
    getValidator(A) {
        var Q;
        let B = "$id" in A && typeof A.$id === "string" ? (Q = this._ajv.getSchema(A.$id)) !== null && Q !== void 0 ? Q : this._ajv.compile(A) : this._ajv.compile(A);
        return (G) => {
            if (B(G)) return {
                valid: !0,
                data: G,
                errorMessage: void 0
            };
            else return {
                valid: !1,
                data: void 0,
                errorMessage: this._ajv.errorsText(B.errors)
            }
        }
    }
}
