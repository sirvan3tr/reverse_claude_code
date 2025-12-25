var gA1 = O(() => {
    MLA();
    eQ = i3.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    rU = class rU extends Error {
        get errors() {
            return this.issues
        }
        constructor(A) {
            super();
            this.issues = [], this.addIssue = (B) => {
                this.issues = [...this.issues, B]
            }, this.addIssues = (B = []) => {
                this.issues = [...this.issues, ...B]
            };
            let Q = new.target.prototype;
            if (Object.setPrototypeOf) Object.setPrototypeOf(this, Q);
            else this.__proto__ = Q;
            this.name = "ZodError", this.issues = A
        }
        format(A) {
            let Q = A || function(Z) {
                    return Z.message
                },
                B = {
                    _errors: []
                },
                G = (Z) => {
                    for (let Y of Z.issues)
                        if (Y.code === "invalid_union") Y.unionErrors.map(G);
                        else if (Y.code === "invalid_return_type") G(Y.returnTypeError);
                    else if (Y.code === "invalid_arguments") G(Y.argumentsError);
                    else if (Y.path.length === 0) B._errors.push(Q(Y));
                    else {
                        let J = B,
                            X = 0;
                        while (X < Y.path.length) {
                            let I = Y.path[X];
                            if (X !== Y.path.length - 1) J[I] = J[I] || {
                                _errors: []
                            };
                            else J[I] = J[I] || {
                                _errors: []
                            }, J[I]._errors.push(Q(Y));
                            J = J[I], X++
                        }
                    }
                };
            return G(this), B
        }
        static assert(A) {
            if (!(A instanceof rU)) throw Error(`Not a ZodError: ${A}`)
        }
        toString() {
            return this.message
        }
        get message() {
            return JSON.stringify(this.issues, i3.jsonStringifyReplacer, 2)
        }
        get isEmpty() {
            return this.issues.length === 0
        }
        flatten(A = (Q) => Q.message) {
            let Q = {},
                B = [];
            for (let G of this.issues)
                if (G.path.length > 0) {
                    let Z = G.path[0];
                    Q[Z] = Q[Z] || [], Q[Z].push(A(G))
                } else B.push(A(G));
            return {
                formErrors: B,
                fieldErrors: Q
            }
        }
        get formErrors() {
            return this.flatten()
        }
    };
    rU.create = (A) => {
        return new rU(A)
    }
});
