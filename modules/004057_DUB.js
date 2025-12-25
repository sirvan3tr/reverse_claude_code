var DUB = U((mUG, HUB) => {
    var {
        defineProperty: m11,
        getOwnPropertyDescriptor: J33,
        getOwnPropertyNames: X33
    } = Object, I33 = Object.prototype.hasOwnProperty, Wn = (A, Q) => m11(A, "name", {
        value: Q,
        configurable: !0
    }), W33 = (A, Q) => {
        for (var B in Q) m11(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, K33 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of X33(Q))
                if (!I33.call(A, Z) && Z !== B) m11(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = J33(Q, Z)) || G.enumerable
                })
        }
        return A
    }, V33 = (A) => K33(m11({}, "__esModule", {
        value: !0
    }), A), IUB = {};
    W33(IUB, {
        Field: () => F33,
        Fields: () => E33,
        HttpRequest: () => z33,
        HttpResponse: () => C33,
        IHttpRequest: () => WUB.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => H33,
        isValidHostname: () => VUB,
        resolveHttpHandlerRuntimeConfig: () => D33
    });
    HUB.exports = V33(IUB);
    var H33 = Wn((A) => {
            return {
                setHttpHandler(Q) {
                    A.httpHandler = Q
                },
                httpHandler() {
                    return A.httpHandler
                },
                updateHttpClientConfig(Q, B) {
                    A.httpHandler?.updateHttpClientConfig(Q, B)
                },
                httpHandlerConfigs() {
                    return A.httpHandler.httpHandlerConfigs()
                }
            }
        }, "getHttpHandlerExtensionConfiguration"),
        D33 = Wn((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        WUB = XUB(),
        F33 = class {
            static {
                Wn(this, "Field")
            }
            constructor({
                name: A,
                kind: Q = WUB.FieldPosition.HEADER,
                values: B = []
            }) {
                this.name = A, this.kind = Q, this.values = B
            }
            add(A) {
                this.values.push(A)
            }
            set(A) {
                this.values = A
            }
            remove(A) {
                this.values = this.values.filter((Q) => Q !== A)
            }
            toString() {
                return this.values.map((A) => A.includes(",") || A.includes(" ") ? `"${A}"` : A).join(", ")
            }
            get() {
                return this.values
            }
        },
        E33 = class {
            constructor({
                fields: A = [],
                encoding: Q = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = Q
            }
            static {
                Wn(this, "Fields")
            }
            setField(A) {
                this.entries[A.name.toLowerCase()] = A
            }
            getField(A) {
                return this.entries[A.toLowerCase()]
            }
            removeField(A) {
                delete this.entries[A.toLowerCase()]
            }
            getByType(A) {
                return Object.values(this.entries).filter((Q) => Q.kind === A)
            }
        },
        z33 = class A {
            static {
                Wn(this, "HttpRequest")
            }
            constructor(Q) {
                this.method = Q.method || "GET", this.hostname = Q.hostname || "localhost", this.port = Q.port, this.query = Q.query || {}, this.headers = Q.headers || {}, this.body = Q.body, this.protocol = Q.protocol ? Q.protocol.slice(-1) !== ":" ? `${Q.protocol}:` : Q.protocol : "https:", this.path = Q.path ? Q.path.charAt(0) !== "/" ? `/${Q.path}` : Q.path : "/", this.username = Q.username, this.password = Q.password, this.fragment = Q.fragment
            }
            static clone(Q) {
                let B = new A({
                    ...Q,
                    headers: {
                        ...Q.headers
                    }
                });
                if (B.query) B.query = KUB(B.query);
                return B
            }
            static isInstance(Q) {
                if (!Q) return !1;
                let B = Q;
                return "method" in B && "protocol" in B && "hostname" in B && "path" in B && typeof B.query === "object" && typeof B.headers === "object"
            }
            clone() {
                return A.clone(this)
            }
        };

    function KUB(A) {
        return Object.keys(A).reduce((Q, B) => {
            let G = A[B];
            return {
                ...Q,
                [B]: Array.isArray(G) ? [...G] : G
            }
        }, {})
    }
    Wn(KUB, "cloneQuery");
    var C33 = class {
        static {
            Wn(this, "HttpResponse")
        }
        constructor(A) {
            this.statusCode = A.statusCode, this.reason = A.reason, this.headers = A.headers || {}, this.body = A.body
        }
        static isInstance(A) {
            if (!A) return !1;
            let Q = A;
            return typeof Q.statusCode === "number" && typeof Q.headers === "object"
        }
    };

    function VUB(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    Wn(VUB, "isValidHostname")
});
