class s90 {
    constructor(A) {
        this._def = A, this.def = A
    }
    implement(A) {
        if (typeof A !== "function") throw Error("implement() must be called with a function");
        let Q = (...B) => {
            let G = this._def.input ? T_A(this._def.input, B, void 0, {
                callee: Q
            }) : B;
            if (!Array.isArray(G)) throw Error("Invalid arguments schema: not an array or tuple schema.");
            let Z = A(...G);
            return this._def.output ? T_A(this._def.output, Z, void 0, {
                callee: Q
            }) : Z
        };
        return Q
    }
    implementAsync(A) {
        if (typeof A !== "function") throw Error("implement() must be called with a function");
        let Q = async (...B) => {
            let G = this._def.input ? await P_A(this._def.input, B, void 0, {
                callee: Q
            }) : B;
            if (!Array.isArray(G)) throw Error("Invalid arguments schema: not an array or tuple schema.");
            let Z = await A(...G);
            return this._def.output ? P_A(this._def.output, Z, void 0, {
                callee: Q
            }) : Z
        };
        return Q
    }
    input(...A) {
        let Q = this.constructor;
        if (Array.isArray(A[0])) return new Q({
            type: "function",
            input: new DBA({
                type: "tuple",
                items: A[0],
                rest: A[1]
            }),
            output: this._def.output
        });
        return new Q({
            type: "function",
            input: A[0],
            output: this._def.output
        })
    }
    output(A) {
        return new this.constructor({
            type: "function",
            input: this._def.input,
            output: A
        })
    }
}

