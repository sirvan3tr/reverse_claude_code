var ZRB = U((kK3) => {
    var eE = d01(),
        Aw = c01(),
        z7 = Aw.implSymbol,
        yK3 = Aw.ctorRegistrySymbol;
    kK3.is = (A) => {
        return Aw.isObject(A) && Aw.hasOwn(A, z7) && A[z7] instanceof Sv.implementation
    };
    kK3.isImpl = (A) => {
        return Aw.isObject(A) && A instanceof Sv.implementation
    };
    kK3.convert = (A, Q, {
        context: B = "The provided value"
    } = {}) => {
        if (kK3.is(Q)) return Aw.implForWrapper(Q);
        throw new A.TypeError(`${B} is not of type 'URL'.`)
    };

    function QRB(A, Q) {
        let B;
        if (Q !== void 0) B = Q.prototype;
        if (!Aw.isObject(B)) B = A[yK3].URL.prototype;
        return Object.create(B)
    }
    kK3.create = (A, Q, B) => {
        let G = QRB(A);
        return kK3.setup(G, A, Q, B)
    };
    kK3.createImpl = (A, Q, B) => {
        let G = kK3.create(A, Q, B);
        return Aw.implForWrapper(G)
    };
    kK3._internalSetup = (A, Q) => {};
    kK3.setup = (A, Q, B = [], G = {}) => {
        if (G.wrapper = A, kK3._internalSetup(A, Q), Object.defineProperty(A, z7, {
                value: new Sv.implementation(Q, B, G),
                configurable: !0
            }), A[z7][Aw.wrapperSymbol] = A, Sv.init) Sv.init(A[z7]);
        return A
    };
    kK3.new = (A, Q) => {
        let B = QRB(A, Q);
        if (kK3._internalSetup(B, A), Object.defineProperty(B, z7, {
                value: Object.create(Sv.implementation.prototype),
                configurable: !0
            }), B[z7][Aw.wrapperSymbol] = B, Sv.init) Sv.init(B[z7]);
        return B[z7]
    };
    var vK3 = new Set(["Window", "Worker"]);
    kK3.install = (A, Q) => {
        if (!Q.some((Z) => vK3.has(Z))) return;
        let B = Aw.initCtorRegistry(A);
        class G {
            constructor(Z) {
                if (arguments.length < 1) throw new A.TypeError(`Failed to construct 'URL': 1 argument required, but only ${arguments.length} present.`);
                let Y = [];
                {
                    let J = arguments[0];
                    J = eE.USVString(J, {
                        context: "Failed to construct 'URL': parameter 1",
                        globals: A
                    }), Y.push(J)
                } {
                    let J = arguments[1];
                    if (J !== void 0) J = eE.USVString(J, {
                        context: "Failed to construct 'URL': parameter 2",
                        globals: A
                    });
                    Y.push(J)
                }
                return kK3.setup(Object.create(new.target.prototype), A, Y)
            }
            toJSON() {
                let Z = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Z)) throw new A.TypeError("'toJSON' called on an object that is not a valid instance of URL.");
                return Z[z7].toJSON()
            }
            get href() {
                let Z = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Z)) throw new A.TypeError("'get href' called on an object that is not a valid instance of URL.");
                return Z[z7].href
            }
            set href(Z) {
                let Y = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Y)) throw new A.TypeError("'set href' called on an object that is not a valid instance of URL.");
                Z = eE.USVString(Z, {
                    context: "Failed to set the 'href' property on 'URL': The provided value",
                    globals: A
                }), Y[z7].href = Z
            }
            toString() {
                let Z = this;
                if (!kK3.is(Z)) throw new A.TypeError("'toString' called on an object that is not a valid instance of URL.");
                return Z[z7].href
            }
            get origin() {
                let Z = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Z)) throw new A.TypeError("'get origin' called on an object that is not a valid instance of URL.");
                return Z[z7].origin
            }
            get protocol() {
                let Z = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Z)) throw new A.TypeError("'get protocol' called on an object that is not a valid instance of URL.");
                return Z[z7].protocol
            }
            set protocol(Z) {
                let Y = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Y)) throw new A.TypeError("'set protocol' called on an object that is not a valid instance of URL.");
                Z = eE.USVString(Z, {
                    context: "Failed to set the 'protocol' property on 'URL': The provided value",
                    globals: A
                }), Y[z7].protocol = Z
            }
            get username() {
                let Z = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Z)) throw new A.TypeError("'get username' called on an object that is not a valid instance of URL.");
                return Z[z7].username
            }
            set username(Z) {
                let Y = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Y)) throw new A.TypeError("'set username' called on an object that is not a valid instance of URL.");
                Z = eE.USVString(Z, {
                    context: "Failed to set the 'username' property on 'URL': The provided value",
                    globals: A
                }), Y[z7].username = Z
            }
            get password() {
                let Z = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Z)) throw new A.TypeError("'get password' called on an object that is not a valid instance of URL.");
                return Z[z7].password
            }
            set password(Z) {
                let Y = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Y)) throw new A.TypeError("'set password' called on an object that is not a valid instance of URL.");
                Z = eE.USVString(Z, {
                    context: "Failed to set the 'password' property on 'URL': The provided value",
                    globals: A
                }), Y[z7].password = Z
            }
            get host() {
                let Z = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Z)) throw new A.TypeError("'get host' called on an object that is not a valid instance of URL.");
                return Z[z7].host
            }
            set host(Z) {
                let Y = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Y)) throw new A.TypeError("'set host' called on an object that is not a valid instance of URL.");
                Z = eE.USVString(Z, {
                    context: "Failed to set the 'host' property on 'URL': The provided value",
                    globals: A
                }), Y[z7].host = Z
            }
            get hostname() {
                let Z = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Z)) throw new A.TypeError("'get hostname' called on an object that is not a valid instance of URL.");
                return Z[z7].hostname
            }
            set hostname(Z) {
                let Y = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Y)) throw new A.TypeError("'set hostname' called on an object that is not a valid instance of URL.");
                Z = eE.USVString(Z, {
                    context: "Failed to set the 'hostname' property on 'URL': The provided value",
                    globals: A
                }), Y[z7].hostname = Z
            }
            get port() {
                let Z = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Z)) throw new A.TypeError("'get port' called on an object that is not a valid instance of URL.");
                return Z[z7].port
            }
            set port(Z) {
                let Y = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Y)) throw new A.TypeError("'set port' called on an object that is not a valid instance of URL.");
                Z = eE.USVString(Z, {
                    context: "Failed to set the 'port' property on 'URL': The provided value",
                    globals: A
                }), Y[z7].port = Z
            }
            get pathname() {
                let Z = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Z)) throw new A.TypeError("'get pathname' called on an object that is not a valid instance of URL.");
                return Z[z7].pathname
            }
            set pathname(Z) {
                let Y = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Y)) throw new A.TypeError("'set pathname' called on an object that is not a valid instance of URL.");
                Z = eE.USVString(Z, {
                    context: "Failed to set the 'pathname' property on 'URL': The provided value",
                    globals: A
                }), Y[z7].pathname = Z
            }
            get search() {
                let Z = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Z)) throw new A.TypeError("'get search' called on an object that is not a valid instance of URL.");
                return Z[z7].search
            }
            set search(Z) {
                let Y = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Y)) throw new A.TypeError("'set search' called on an object that is not a valid instance of URL.");
                Z = eE.USVString(Z, {
                    context: "Failed to set the 'search' property on 'URL': The provided value",
                    globals: A
                }), Y[z7].search = Z
            }
            get searchParams() {
                let Z = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Z)) throw new A.TypeError("'get searchParams' called on an object that is not a valid instance of URL.");
                return Aw.getSameObject(this, "searchParams", () => {
                    return Aw.tryWrapperForImpl(Z[z7].searchParams)
                })
            }
            get hash() {
                let Z = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Z)) throw new A.TypeError("'get hash' called on an object that is not a valid instance of URL.");
                return Z[z7].hash
            }
            set hash(Z) {
                let Y = this !== null && this !== void 0 ? this : A;
                if (!kK3.is(Y)) throw new A.TypeError("'set hash' called on an object that is not a valid instance of URL.");
                Z = eE.USVString(Z, {
                    context: "Failed to set the 'hash' property on 'URL': The provided value",
                    globals: A
                }), Y[z7].hash = Z
            }
            static parse(Z) {
                if (arguments.length < 1) throw new A.TypeError(`Failed to execute 'parse' on 'URL': 1 argument required, but only ${arguments.length} present.`);
                let Y = [];
                {
                    let J = arguments[0];
                    J = eE.USVString(J, {
                        context: "Failed to execute 'parse' on 'URL': parameter 1",
                        globals: A
                    }), Y.push(J)
                } {
                    let J = arguments[1];
                    if (J !== void 0) J = eE.USVString(J, {
                        context: "Failed to execute 'parse' on 'URL': parameter 2",
                        globals: A
                    });
                    Y.push(J)
                }
                return Aw.tryWrapperForImpl(Sv.implementation.parse(A, ...Y))
            }
            static canParse(Z) {
                if (arguments.length < 1) throw new A.TypeError(`Failed to execute 'canParse' on 'URL': 1 argument required, but only ${arguments.length} present.`);
                let Y = [];
                {
                    let J = arguments[0];
                    J = eE.USVString(J, {
                        context: "Failed to execute 'canParse' on 'URL': parameter 1",
                        globals: A
                    }), Y.push(J)
                } {
                    let J = arguments[1];
                    if (J !== void 0) J = eE.USVString(J, {
                        context: "Failed to execute 'canParse' on 'URL': parameter 2",
                        globals: A
                    });
                    Y.push(J)
                }
                return Sv.implementation.canParse(...Y)
            }
        }
        if (Object.defineProperties(G.prototype, {
                toJSON: {
                    enumerable: !0
                },
                href: {
                    enumerable: !0
                },
                toString: {
                    enumerable: !0
                },
                origin: {
                    enumerable: !0
                },
                protocol: {
                    enumerable: !0
                },
                username: {
                    enumerable: !0
                },
                password: {
                    enumerable: !0
                },
                host: {
                    enumerable: !0
                },
                hostname: {
                    enumerable: !0
                },
                port: {
                    enumerable: !0
                },
                pathname: {
                    enumerable: !0
                },
                search: {
                    enumerable: !0
                },
                searchParams: {
                    enumerable: !0
                },
                hash: {
                    enumerable: !0
                },
                [Symbol.toStringTag]: {
                    value: "URL",
                    configurable: !0
                }
            }), Object.defineProperties(G, {
                parse: {
                    enumerable: !0
                },
                canParse: {
                    enumerable: !0
                }
            }), B.URL = G, Object.defineProperty(A, "URL", {
                configurable: !0,
                writable: !0,
                value: G
            }), Q.includes("Window")) Object.defineProperty(A, "webkitURL", {
            configurable: !0,
            writable: !0,
            value: G
        })
    };
    var Sv = ARB()
});
