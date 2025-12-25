var $VQ = U((qb4) => {
    var zb4 = FVQ(),
        Cb4 = (A) => {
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
        },
        $b4 = (A) => {
            return {
                httpHandler: A.httpHandler()
            }
        };
    class EVQ {
        name;
        kind;
        values;
        constructor({
            name: A,
            kind: Q = zb4.FieldPosition.HEADER,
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
    }
    class zVQ {
        entries = {};
        encoding;
        constructor({
            fields: A = [],
            encoding: Q = "utf-8"
        }) {
            A.forEach(this.setField.bind(this)), this.encoding = Q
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
    }
    class icA {
        method;
        protocol;
        hostname;
        port;
        path;
        query;
        headers;
        username;
        password;
        fragment;
        body;
        constructor(A) {
            this.method = A.method || "GET", this.hostname = A.hostname || "localhost", this.port = A.port, this.query = A.query || {}, this.headers = A.headers || {}, this.body = A.body, this.protocol = A.protocol ? A.protocol.slice(-1) !== ":" ? `${A.protocol}:` : A.protocol : "https:", this.path = A.path ? A.path.charAt(0) !== "/" ? `/${A.path}` : A.path : "/", this.username = A.username, this.password = A.password, this.fragment = A.fragment
        }
        static clone(A) {
            let Q = new icA({
                ...A,
                headers: {
                    ...A.headers
                }
            });
            if (Q.query) Q.query = Ub4(Q.query);
            return Q
        }
        static isInstance(A) {
            if (!A) return !1;
            let Q = A;
            return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object"
        }
        clone() {
            return icA.clone(this)
        }
    }

    function Ub4(A) {
        return Object.keys(A).reduce((Q, B) => {
            let G = A[B];
            return {
                ...Q,
                [B]: Array.isArray(G) ? [...G] : G
            }
        }, {})
    }
    class CVQ {
        statusCode;
        reason;
        headers;
        body;
        constructor(A) {
            this.statusCode = A.statusCode, this.reason = A.reason, this.headers = A.headers || {}, this.body = A.body
        }
        static isInstance(A) {
            if (!A) return !1;
            let Q = A;
            return typeof Q.statusCode === "number" && typeof Q.headers === "object"
        }
    }

    function wb4(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    qb4.Field = EVQ;
    qb4.Fields = zVQ;
    qb4.HttpRequest = icA;
    qb4.HttpResponse = CVQ;
    qb4.getHttpHandlerExtensionConfiguration = Cb4;
    qb4.isValidHostname = wb4;
    qb4.resolveHttpHandlerRuntimeConfig = $b4
});
