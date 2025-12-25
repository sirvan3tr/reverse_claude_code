var aa1 = U((AwG, QwB) => {
    var {
        defineProperty: o11,
        getOwnPropertyDescriptor: U53,
        getOwnPropertyNames: w53
    } = Object, q53 = Object.prototype.hasOwnProperty, Kn = (A, Q) => o11(A, "name", {
        value: Q,
        configurable: !0
    }), N53 = (A, Q) => {
        for (var B in Q) o11(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, L53 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of w53(Q))
                if (!q53.call(A, Z) && Z !== B) o11(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = U53(Q, Z)) || G.enumerable
                })
        }
        return A
    }, O53 = (A) => L53(o11({}, "__esModule", {
        value: !0
    }), A), aUB = {};
    N53(aUB, {
        Field: () => j53,
        Fields: () => T53,
        HttpRequest: () => P53,
        HttpResponse: () => S53,
        getHttpHandlerExtensionConfiguration: () => M53,
        isValidHostname: () => AwB,
        resolveHttpHandlerRuntimeConfig: () => R53
    });
    QwB.exports = O53(aUB);
    var M53 = Kn((A) => {
            let Q = A.httpHandler;
            return {
                setHttpHandler(B) {
                    Q = B
                },
                httpHandler() {
                    return Q
                },
                updateHttpClientConfig(B, G) {
                    Q.updateHttpClientConfig(B, G)
                },
                httpHandlerConfigs() {
                    return Q.httpHandlerConfigs()
                }
            }
        }, "getHttpHandlerExtensionConfiguration"),
        R53 = Kn((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        _53 = na1(),
        oUB = class {
            constructor({
                name: Q,
                kind: B = _53.FieldPosition.HEADER,
                values: G = []
            }) {
                this.name = Q, this.kind = B, this.values = G
            }
            add(Q) {
                this.values.push(Q)
            }
            set(Q) {
                this.values = Q
            }
            remove(Q) {
                this.values = this.values.filter((B) => B !== Q)
            }
            toString() {
                return this.values.map((Q) => Q.includes(",") || Q.includes(" ") ? `"${Q}"` : Q).join(", ")
            }
            get() {
                return this.values
            }
        };
    Kn(oUB, "Field");
    var j53 = oUB,
        rUB = class {
            constructor({
                fields: Q = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, Q.forEach(this.setField.bind(this)), this.encoding = B
            }
            setField(Q) {
                this.entries[Q.name.toLowerCase()] = Q
            }
            getField(Q) {
                return this.entries[Q.toLowerCase()]
            }
            removeField(Q) {
                delete this.entries[Q.toLowerCase()]
            }
            getByType(Q) {
                return Object.values(this.entries).filter((B) => B.kind === Q)
            }
        };
    Kn(rUB, "Fields");
    var T53 = rUB,
        sUB = class A {
            constructor(Q) {
                this.method = Q.method || "GET", this.hostname = Q.hostname || "localhost", this.port = Q.port, this.query = Q.query || {}, this.headers = Q.headers || {}, this.body = Q.body, this.protocol = Q.protocol ? Q.protocol.slice(-1) !== ":" ? `${Q.protocol}:` : Q.protocol : "https:", this.path = Q.path ? Q.path.charAt(0) !== "/" ? `/${Q.path}` : Q.path : "/", this.username = Q.username, this.password = Q.password, this.fragment = Q.fragment
            }
            static isInstance(Q) {
                if (!Q) return !1;
                let B = Q;
                return "method" in B && "protocol" in B && "hostname" in B && "path" in B && typeof B.query === "object" && typeof B.headers === "object"
            }
            clone() {
                let Q = new A({
                    ...this,
                    headers: {
                        ...this.headers
                    }
                });
                if (Q.query) Q.query = tUB(Q.query);
                return Q
            }
        };
    Kn(sUB, "HttpRequest");
    var P53 = sUB;

    function tUB(A) {
        return Object.keys(A).reduce((Q, B) => {
            let G = A[B];
            return {
                ...Q,
                [B]: Array.isArray(G) ? [...G] : G
            }
        }, {})
    }
    Kn(tUB, "cloneQuery");
    var eUB = class {
        constructor(Q) {
            this.statusCode = Q.statusCode, this.reason = Q.reason, this.headers = Q.headers || {}, this.body = Q.body
        }
        static isInstance(Q) {
            if (!Q) return !1;
            let B = Q;
            return typeof B.statusCode === "number" && typeof B.headers === "object"
        }
    };
    Kn(eUB, "HttpResponse");
    var S53 = eUB;

    function AwB(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    Kn(AwB, "isValidHostname")
});
