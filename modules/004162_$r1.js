var $r1 = U((OK3) => {
    var eU = d01(),
        dZ = c01(),
        NK3 = iMB(),
        aMB = dZ.newObjectInRealm,
        KW = dZ.implSymbol,
        oMB = dZ.ctorRegistrySymbol;
    OK3.is = (A) => {
        return dZ.isObject(A) && dZ.hasOwn(A, KW) && A[KW] instanceof Cn.implementation
    };
    OK3.isImpl = (A) => {
        return dZ.isObject(A) && A instanceof Cn.implementation
    };
    OK3.convert = (A, Q, {
        context: B = "The provided value"
    } = {}) => {
        if (OK3.is(Q)) return dZ.implForWrapper(Q);
        throw new A.TypeError(`${B} is not of type 'URLSearchParams'.`)
    };
    OK3.createDefaultIterator = (A, Q, B) => {
        let Z = A[oMB]["URLSearchParams Iterator"],
            Y = Object.create(Z);
        return Object.defineProperty(Y, dZ.iterInternalSymbol, {
            value: {
                target: Q,
                kind: B,
                index: 0
            },
            configurable: !0
        }), Y
    };

    function rMB(A, Q) {
        let B;
        if (Q !== void 0) B = Q.prototype;
        if (!dZ.isObject(B)) B = A[oMB].URLSearchParams.prototype;
        return Object.create(B)
    }
    OK3.create = (A, Q, B) => {
        let G = rMB(A);
        return OK3.setup(G, A, Q, B)
    };
    OK3.createImpl = (A, Q, B) => {
        let G = OK3.create(A, Q, B);
        return dZ.implForWrapper(G)
    };
    OK3._internalSetup = (A, Q) => {};
    OK3.setup = (A, Q, B = [], G = {}) => {
        if (G.wrapper = A, OK3._internalSetup(A, Q), Object.defineProperty(A, KW, {
                value: new Cn.implementation(Q, B, G),
                configurable: !0
            }), A[KW][dZ.wrapperSymbol] = A, Cn.init) Cn.init(A[KW]);
        return A
    };
    OK3.new = (A, Q) => {
        let B = rMB(A, Q);
        if (OK3._internalSetup(B, A), Object.defineProperty(B, KW, {
                value: Object.create(Cn.implementation.prototype),
                configurable: !0
            }), B[KW][dZ.wrapperSymbol] = B, Cn.init) Cn.init(B[KW]);
        return B[KW]
    };
    var LK3 = new Set(["Window", "Worker"]);
    OK3.install = (A, Q) => {
        if (!Q.some((Z) => LK3.has(Z))) return;
        let B = dZ.initCtorRegistry(A);
        class G {
            constructor() {
                let Z = [];
                {
                    let Y = arguments[0];
                    if (Y !== void 0)
                        if (dZ.isObject(Y))
                            if (Y[Symbol.iterator] !== void 0)
                                if (!dZ.isObject(Y)) throw new A.TypeError("Failed to construct 'URLSearchParams': parameter 1 sequence is not an iterable object.");
                                else {
                                    let J = [],
                                        X = Y;
                                    for (let I of X) {
                                        if (!dZ.isObject(I)) throw new A.TypeError("Failed to construct 'URLSearchParams': parameter 1 sequence's element is not an iterable object.");
                                        else {
                                            let W = [],
                                                K = I;
                                            for (let V of K) V = eU.USVString(V, {
                                                context: "Failed to construct 'URLSearchParams': parameter 1 sequence's element's element",
                                                globals: A
                                            }), W.push(V);
                                            I = W
                                        }
                                        J.push(I)
                                    }
                                    Y = J
                                }
                    else if (!dZ.isObject(Y)) throw new A.TypeError("Failed to construct 'URLSearchParams': parameter 1 record is not an object.");
                    else {
                        let J = Object.create(null);
                        for (let X of Reflect.ownKeys(Y)) {
                            let I = Object.getOwnPropertyDescriptor(Y, X);
                            if (I && I.enumerable) {
                                let W = X;
                                W = eU.USVString(W, {
                                    context: "Failed to construct 'URLSearchParams': parameter 1 record's key",
                                    globals: A
                                });
                                let K = Y[X];
                                K = eU.USVString(K, {
                                    context: "Failed to construct 'URLSearchParams': parameter 1 record's value",
                                    globals: A
                                }), J[W] = K
                            }
                        }
                        Y = J
                    } else Y = eU.USVString(Y, {
                        context: "Failed to construct 'URLSearchParams': parameter 1",
                        globals: A
                    });
                    else Y = "";
                    Z.push(Y)
                }
                return OK3.setup(Object.create(new.target.prototype), A, Z)
            }
            append(Z, Y) {
                let J = this !== null && this !== void 0 ? this : A;
                if (!OK3.is(J)) throw new A.TypeError("'append' called on an object that is not a valid instance of URLSearchParams.");
                if (arguments.length < 2) throw new A.TypeError(`Failed to execute 'append' on 'URLSearchParams': 2 arguments required, but only ${arguments.length} present.`);
                let X = [];
                {
                    let I = arguments[0];
                    I = eU.USVString(I, {
                        context: "Failed to execute 'append' on 'URLSearchParams': parameter 1",
                        globals: A
                    }), X.push(I)
                } {
                    let I = arguments[1];
                    I = eU.USVString(I, {
                        context: "Failed to execute 'append' on 'URLSearchParams': parameter 2",
                        globals: A
                    }), X.push(I)
                }
                return dZ.tryWrapperForImpl(J[KW].append(...X))
            }
            delete(Z) {
                let Y = this !== null && this !== void 0 ? this : A;
                if (!OK3.is(Y)) throw new A.TypeError("'delete' called on an object that is not a valid instance of URLSearchParams.");
                if (arguments.length < 1) throw new A.TypeError(`Failed to execute 'delete' on 'URLSearchParams': 1 argument required, but only ${arguments.length} present.`);
                let J = [];
                {
                    let X = arguments[0];
                    X = eU.USVString(X, {
                        context: "Failed to execute 'delete' on 'URLSearchParams': parameter 1",
                        globals: A
                    }), J.push(X)
                } {
                    let X = arguments[1];
                    if (X !== void 0) X = eU.USVString(X, {
                        context: "Failed to execute 'delete' on 'URLSearchParams': parameter 2",
                        globals: A
                    });
                    J.push(X)
                }
                return dZ.tryWrapperForImpl(Y[KW].delete(...J))
            }
            get(Z) {
                let Y = this !== null && this !== void 0 ? this : A;
                if (!OK3.is(Y)) throw new A.TypeError("'get' called on an object that is not a valid instance of URLSearchParams.");
                if (arguments.length < 1) throw new A.TypeError(`Failed to execute 'get' on 'URLSearchParams': 1 argument required, but only ${arguments.length} present.`);
                let J = [];
                {
                    let X = arguments[0];
                    X = eU.USVString(X, {
                        context: "Failed to execute 'get' on 'URLSearchParams': parameter 1",
                        globals: A
                    }), J.push(X)
                }
                return Y[KW].get(...J)
            }
            getAll(Z) {
                let Y = this !== null && this !== void 0 ? this : A;
                if (!OK3.is(Y)) throw new A.TypeError("'getAll' called on an object that is not a valid instance of URLSearchParams.");
                if (arguments.length < 1) throw new A.TypeError(`Failed to execute 'getAll' on 'URLSearchParams': 1 argument required, but only ${arguments.length} present.`);
                let J = [];
                {
                    let X = arguments[0];
                    X = eU.USVString(X, {
                        context: "Failed to execute 'getAll' on 'URLSearchParams': parameter 1",
                        globals: A
                    }), J.push(X)
                }
                return dZ.tryWrapperForImpl(Y[KW].getAll(...J))
            }
            has(Z) {
                let Y = this !== null && this !== void 0 ? this : A;
                if (!OK3.is(Y)) throw new A.TypeError("'has' called on an object that is not a valid instance of URLSearchParams.");
                if (arguments.length < 1) throw new A.TypeError(`Failed to execute 'has' on 'URLSearchParams': 1 argument required, but only ${arguments.length} present.`);
                let J = [];
                {
                    let X = arguments[0];
                    X = eU.USVString(X, {
                        context: "Failed to execute 'has' on 'URLSearchParams': parameter 1",
                        globals: A
                    }), J.push(X)
                } {
                    let X = arguments[1];
                    if (X !== void 0) X = eU.USVString(X, {
                        context: "Failed to execute 'has' on 'URLSearchParams': parameter 2",
                        globals: A
                    });
                    J.push(X)
                }
                return Y[KW].has(...J)
            }
            set(Z, Y) {
                let J = this !== null && this !== void 0 ? this : A;
                if (!OK3.is(J)) throw new A.TypeError("'set' called on an object that is not a valid instance of URLSearchParams.");
                if (arguments.length < 2) throw new A.TypeError(`Failed to execute 'set' on 'URLSearchParams': 2 arguments required, but only ${arguments.length} present.`);
                let X = [];
                {
                    let I = arguments[0];
                    I = eU.USVString(I, {
                        context: "Failed to execute 'set' on 'URLSearchParams': parameter 1",
                        globals: A
                    }), X.push(I)
                } {
                    let I = arguments[1];
                    I = eU.USVString(I, {
                        context: "Failed to execute 'set' on 'URLSearchParams': parameter 2",
                        globals: A
                    }), X.push(I)
                }
                return dZ.tryWrapperForImpl(J[KW].set(...X))
            }
            sort() {
                let Z = this !== null && this !== void 0 ? this : A;
                if (!OK3.is(Z)) throw new A.TypeError("'sort' called on an object that is not a valid instance of URLSearchParams.");
                return dZ.tryWrapperForImpl(Z[KW].sort())
            }
            toString() {
                let Z = this !== null && this !== void 0 ? this : A;
                if (!OK3.is(Z)) throw new A.TypeError("'toString' called on an object that is not a valid instance of URLSearchParams.");
                return Z[KW].toString()
            }
            keys() {
                if (!OK3.is(this)) throw new A.TypeError("'keys' called on an object that is not a valid instance of URLSearchParams.");
                return OK3.createDefaultIterator(A, this, "key")
            }
            values() {
                if (!OK3.is(this)) throw new A.TypeError("'values' called on an object that is not a valid instance of URLSearchParams.");
                return OK3.createDefaultIterator(A, this, "value")
            }
            entries() {
                if (!OK3.is(this)) throw new A.TypeError("'entries' called on an object that is not a valid instance of URLSearchParams.");
                return OK3.createDefaultIterator(A, this, "key+value")
            }
            forEach(Z) {
                if (!OK3.is(this)) throw new A.TypeError("'forEach' called on an object that is not a valid instance of URLSearchParams.");
                if (arguments.length < 1) throw new A.TypeError("Failed to execute 'forEach' on 'iterable': 1 argument required, but only 0 present.");
                Z = NK3.convert(A, Z, {
                    context: "Failed to execute 'forEach' on 'iterable': The callback provided as parameter 1"
                });
                let Y = arguments[1],
                    J = Array.from(this[KW]),
                    X = 0;
                while (X < J.length) {
                    let [I, W] = J[X].map(dZ.tryWrapperForImpl);
                    Z.call(Y, W, I, this), J = Array.from(this[KW]), X++
                }
            }
            get size() {
                let Z = this !== null && this !== void 0 ? this : A;
                if (!OK3.is(Z)) throw new A.TypeError("'get size' called on an object that is not a valid instance of URLSearchParams.");
                return Z[KW].size
            }
        }
        Object.defineProperties(G.prototype, {
            append: {
                enumerable: !0
            },
            delete: {
                enumerable: !0
            },
            get: {
                enumerable: !0
            },
            getAll: {
                enumerable: !0
            },
            has: {
                enumerable: !0
            },
            set: {
                enumerable: !0
            },
            sort: {
                enumerable: !0
            },
            toString: {
                enumerable: !0
            },
            keys: {
                enumerable: !0
            },
            values: {
                enumerable: !0
            },
            entries: {
                enumerable: !0
            },
            forEach: {
                enumerable: !0
            },
            size: {
                enumerable: !0
            },
            [Symbol.toStringTag]: {
                value: "URLSearchParams",
                configurable: !0
            },
            [Symbol.iterator]: {
                value: G.prototype.entries,
                configurable: !0,
                writable: !0
            }
        }), B.URLSearchParams = G, B["URLSearchParams Iterator"] = Object.create(B["%IteratorPrototype%"], {
            [Symbol.toStringTag]: {
                configurable: !0,
                value: "URLSearchParams Iterator"
            }
        }), dZ.define(B["URLSearchParams Iterator"], {
            next() {
                let Z = this && this[dZ.iterInternalSymbol];
                if (!Z) throw new A.TypeError("next() called on a value that is not a URLSearchParams iterator object");
                let {
                    target: Y,
                    kind: J,
                    index: X
                } = Z, I = Array.from(Y[KW]), W = I.length;
                if (X >= W) return aMB(A, {
                    value: void 0,
                    done: !0
                });
                let K = I[X];
                return Z.index = X + 1, aMB(A, dZ.iteratorResult(K.map(dZ.tryWrapperForImpl), J))
            }
        }), Object.defineProperty(A, "URLSearchParams", {
            configurable: !0,
            writable: !0,
            value: G
        })
    };
    var Cn = nMB()
});
