var v80 = U((poB) => {
    Object.defineProperty(poB, "__esModule", {
        value: !0
    });
    poB.ValueScope = poB.ValueScopeName = poB.Scope = poB.varKinds = poB.UsedValueState = void 0;
    var Lw = ljA();
    class moB extends Error {
        constructor(A) {
            super(`CodeGen: "code" for ${A} not defined`);
            this.value = A.value
        }
    }
    var _61;
    (function(A) {
        A[A.Started = 0] = "Started", A[A.Completed = 1] = "Completed"
    })(_61 || (poB.UsedValueState = _61 = {}));
    poB.varKinds = {
        const: new Lw.Name("const"),
        let: new Lw.Name("let"),
        var: new Lw.Name("var")
    };
    class x80 {
        constructor({
            prefixes: A,
            parent: Q
        } = {}) {
            this._names = {}, this._prefixes = A, this._parent = Q
        }
        toName(A) {
            return A instanceof Lw.Name ? A : this.name(A)
        }
        name(A) {
            return new Lw.Name(this._newName(A))
        }
        _newName(A) {
            let Q = this._names[A] || this._nameGroup(A);
            return `${A}${Q.index++}`
        }
        _nameGroup(A) {
            var Q, B;
            if (((B = (Q = this._parent) === null || Q === void 0 ? void 0 : Q._prefixes) === null || B === void 0 ? void 0 : B.has(A)) || this._prefixes && !this._prefixes.has(A)) throw Error(`CodeGen: prefix "${A}" is not allowed in this scope`);
            return this._names[A] = {
                prefix: A,
                index: 0
            }
        }
    }
    poB.Scope = x80;
    class y80 extends Lw.Name {
        constructor(A, Q) {
            super(Q);
            this.prefix = A
        }
        setValue(A, {
            property: Q,
            itemIndex: B
        }) {
            this.value = A, this.scopePath = Lw._`.${new Lw.Name(Q)}[${B}]`
        }
    }
    poB.ValueScopeName = y80;
    var zp3 = Lw._`\n`;
    class doB extends x80 {
        constructor(A) {
            super(A);
            this._values = {}, this._scope = A.scope, this.opts = {
                ...A,
                _n: A.lines ? zp3 : Lw.nil
            }
        }
        get() {
            return this._scope
        }
        name(A) {
            return new y80(A, this._newName(A))
        }
        value(A, Q) {
            var B;
            if (Q.ref === void 0) throw Error("CodeGen: ref must be passed in value");
            let G = this.toName(A),
                {
                    prefix: Z
                } = G,
                Y = (B = Q.key) !== null && B !== void 0 ? B : Q.ref,
                J = this._values[Z];
            if (J) {
                let W = J.get(Y);
                if (W) return W
            } else J = this._values[Z] = new Map;
            J.set(Y, G);
            let X = this._scope[Z] || (this._scope[Z] = []),
                I = X.length;
            return X[I] = Q.ref, G.setValue(Q, {
                property: Z,
                itemIndex: I
            }), G
        }
        getValue(A, Q) {
            let B = this._values[A];
            if (!B) return;
            return B.get(Q)
        }
        scopeRefs(A, Q = this._values) {
            return this._reduceValues(Q, (B) => {
                if (B.scopePath === void 0) throw Error(`CodeGen: name "${B}" has no value`);
                return Lw._`${A}${B.scopePath}`
            })
        }
        scopeCode(A = this._values, Q, B) {
            return this._reduceValues(A, (G) => {
                if (G.value === void 0) throw Error(`CodeGen: name "${G}" has no value`);
                return G.value.code
            }, Q, B)
        }
        _reduceValues(A, Q, B = {}, G) {
            let Z = Lw.nil;
            for (let Y in A) {
                let J = A[Y];
                if (!J) continue;
                let X = B[Y] = B[Y] || new Map;
                J.forEach((I) => {
                    if (X.has(I)) return;
                    X.set(I, _61.Started);
                    let W = Q(I);
                    if (W) {
                        let K = this.opts.es5 ? poB.varKinds.var : poB.varKinds.const;
                        Z = Lw._`${Z}${K} ${I} = ${W};${this.opts._n}`
                    } else if (W = G === null || G === void 0 ? void 0 : G(I)) Z = Lw._`${Z}${W}${this.opts._n}`;
                    else throw new moB(I);
                    X.set(I, _61.Completed)
                })
            }
            return Z
        }
    }
    poB.ValueScope = doB
});
