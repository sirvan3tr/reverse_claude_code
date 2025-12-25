var n5B = U((l5B) => {
    Object.defineProperty(l5B, "__esModule", {
        value: !0
    });
    l5B.CompositePropagator = void 0;
    var p5B = y9();
    class c5B {
        _propagators;
        _fields;
        constructor(A = {}) {
            this._propagators = A.propagators ?? [], this._fields = Array.from(new Set(this._propagators.map((Q) => typeof Q.fields === "function" ? Q.fields() : []).reduce((Q, B) => Q.concat(B), [])))
        }
        inject(A, Q, B) {
            for (let G of this._propagators) try {
                G.inject(A, Q, B)
            } catch (Z) {
                p5B.diag.warn(`Failed to inject with ${G.constructor.name}. Err: ${Z.message}`)
            }
        }
        extract(A, Q, B) {
            return this._propagators.reduce((G, Z) => {
                try {
                    return Z.extract(G, Q, B)
                } catch (Y) {
                    p5B.diag.warn(`Failed to extract with ${Z.constructor.name}. Err: ${Y.message}`)
                }
                return G
            }, A)
        }
        fields() {
            return this._fields.slice()
        }
    }
    l5B.CompositePropagator = c5B
});
