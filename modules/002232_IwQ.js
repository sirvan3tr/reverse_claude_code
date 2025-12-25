var IwQ = U((s26) => {
    var i26 = BP1(),
        n26 = (A) => {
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
        a26 = (A) => {
            return {
                httpHandler: A.httpHandler()
            }
        };
    class YwQ {
        name;
        kind;
        values;
        constructor({
            name: A,
            kind: Q = i26.FieldPosition.HEADER,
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
    class JwQ {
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
    class AiA {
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
            let Q = new AiA({
                ...A,
                headers: {
                    ...A.headers
                }
            });
            if (Q.query) Q.query = o26(Q.query);
            return Q
        }
        static isInstance(A) {
            if (!A) return !1;
            let Q = A;
            return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object"
        }
        clone() {
            return AiA.clone(this)
        }
    }

    function o26(A) {
        return Object.keys(A).reduce((Q, B) => {
            let G = A[B];
            return {
                ...Q,
                [B]: Array.isArray(G) ? [...G] : G
            }
        }, {})
    }
    class XwQ {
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

    function r26(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    s26.Field = YwQ;
    s26.Fields = JwQ;
    s26.HttpRequest = AiA;
    s26.HttpResponse = XwQ;
    s26.getHttpHandlerExtensionConfiguration = n26;
    s26.isValidHostname = r26;
    s26.resolveHttpHandlerRuntimeConfig = a26
});
