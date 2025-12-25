var b60 = U((DlB) => {
    Object.defineProperty(DlB, "__esModule", {
        value: !0
    });
    DlB.ValueScope = DlB.ValueScopeName = DlB.Scope = DlB.varKinds = DlB.UsedValueState = void 0;
    var Uw = LjA();
    class VlB extends Error {
        constructor(A) {
            super(`CodeGen: "code" for ${A} not defined`);
            this.value = A.value
        }
    }
    var l41;
    (function(A) {
        A[A.Started = 0] = "Started", A[A.Completed = 1] = "Completed"
    })(l41 || (DlB.UsedValueState = l41 = {}));
    DlB.varKinds = {
        const: new Uw.Name("const"),
        let: new Uw.Name("let"),
        var: new Uw.Name("var")
    };
    class v60 {
        constructor({
            prefixes: A,
            parent: Q
        } = {}) {
            this._names = {}, this._prefixes = A, this._parent = Q
        }
        toName(A) {
            return A instanceof Uw.Name ? A : this.name(A)
        }
        name(A) {
            return new Uw.Name(this._newName(A))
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
    DlB.Scope = v60;
    class k60 extends Uw.Name {
        constructor(A, Q) {
            super(Q);
            this.prefix = A
        }
        setValue(A, {
            property: Q,
            itemIndex: B
        }) {
            this.value = A, this.scopePath = Uw._`.${new Uw.Name(Q)}[${B}]`
        }
    }
    DlB.ValueScopeName = k60;
    var Ek3 = Uw._`\n`;
    class HlB extends v60 {
        constructor(A) {
            super(A);
            this._values = {}, this._scope = A.scope, this.opts = {
                ...A,
                _n: A.lines ? Ek3 : Uw.nil
            }
        }
        get() {
            return this._scope
        }
        name(A) {
            return new k60(A, this._newName(A))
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
                return Uw._`${A}${B.scopePath}`
            })
        }
        scopeCode(A = this._values, Q, B) {
            return this._reduceValues(A, (G) => {
                if (G.value === void 0) throw Error(`CodeGen: name "${G}" has no value`);
                return G.value.code
            }, Q, B)
        }
        _reduceValues(A, Q, B = {}, G) {
            let Z = Uw.nil;
            for (let Y in A) {
                let J = A[Y];
                if (!J) continue;
                let X = B[Y] = B[Y] || new Map;
                J.forEach((I) => {
                    if (X.has(I)) return;
                    X.set(I, l41.Started);
                    let W = Q(I);
                    if (W) {
                        let K = this.opts.es5 ? DlB.varKinds.var : DlB.varKinds.const;
                        Z = Uw._`${Z}${K} ${I} = ${W};${this.opts._n}`
                    } else if (W = G === null || G === void 0 ? void 0 : G(I)) Z = Uw._`${Z}${W}${this.opts._n}`;
                    else throw new VlB(I);
                    X.set(I, l41.Completed)
                })
            }
            return Z
        }
    }
    DlB.ValueScope = HlB
});
