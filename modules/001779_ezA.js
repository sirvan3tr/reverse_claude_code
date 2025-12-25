var ezA = U((Z9Q) => {
    Object.defineProperty(Z9Q, "__esModule", {
        value: !0
    });
    var W64 = xO(),
        cq1 = szA(),
        K64 = LE();

    function V64() {
        let A = K64.GLOBAL_OBJ,
            Q = A.crypto || A.msCrypto,
            B = () => Math.random() * 16;
        try {
            if (Q && Q.randomUUID) return Q.randomUUID().replace(/-/g, "");
            if (Q && Q.getRandomValues) B = () => {
                let G = new Uint8Array(1);
                return Q.getRandomValues(G), G[0]
            }
        } catch (G) {}
        return ([1e7] + 1000 + 4000 + 8000 + 100000000000).replace(/[018]/g, (G) => (G ^ (B() & 15) >> G / 4).toString(16))
    }

    function G9Q(A) {
        return A.exception && A.exception.values ? A.exception.values[0] : void 0
    }

    function H64(A) {
        let {
            message: Q,
            event_id: B
        } = A;
        if (Q) return Q;
        let G = G9Q(A);
        if (G) {
            if (G.type && G.value) return `${G.type}: ${G.value}`;
            return G.type || G.value || B || "<unknown>"
        }
        return B || "<unknown>"
    }

    function D64(A, Q, B) {
        let G = A.exception = A.exception || {},
            Z = G.values = G.values || [],
            Y = Z[0] = Z[0] || {};
        if (!Y.value) Y.value = Q || "";
        if (!Y.type) Y.type = B || "Error"
    }

    function F64(A, Q) {
        let B = G9Q(A);
        if (!B) return;
        let G = {
                type: "generic",
                handled: !0
            },
            Z = B.mechanism;
        if (B.mechanism = {
                ...G,
                ...Z,
                ...Q
            }, Q && "data" in Q) {
            let Y = {
                ...Z && Z.data,
                ...Q.data
            };
            B.mechanism.data = Y
        }
    }
    var E64 = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;

    function z64(A) {
        let Q = A.match(E64) || [],
            B = parseInt(Q[1], 10),
            G = parseInt(Q[2], 10),
            Z = parseInt(Q[3], 10);
        return {
            buildmetadata: Q[5],
            major: isNaN(B) ? void 0 : B,
            minor: isNaN(G) ? void 0 : G,
            patch: isNaN(Z) ? void 0 : Z,
            prerelease: Q[4]
        }
    }

    function C64(A, Q, B = 5) {
        if (Q.lineno === void 0) return;
        let G = A.length,
            Z = Math.max(Math.min(G - 1, Q.lineno - 1), 0);
        Q.pre_context = A.slice(Math.max(0, Z - B), Z).map((Y) => cq1.snipLine(Y, 0)), Q.context_line = cq1.snipLine(A[Math.min(G - 1, Z)], Q.colno || 0), Q.post_context = A.slice(Math.min(Z + 1, G), Z + 1 + B).map((Y) => cq1.snipLine(Y, 0))
    }

    function $64(A) {
        if (A && A.__sentry_captured__) return !0;
        try {
            W64.addNonEnumerableProperty(A, "__sentry_captured__", !0)
        } catch (Q) {}
        return !1
    }

    function U64(A) {
        return Array.isArray(A) ? A : [A]
    }
    Z9Q.addContextToFrame = C64;
    Z9Q.addExceptionMechanism = F64;
    Z9Q.addExceptionTypeValue = D64;
    Z9Q.arrayify = U64;
    Z9Q.checkOrSetAlreadyCaught = $64;
    Z9Q.getEventDescription = H64;
    Z9Q.parseSemver = z64;
    Z9Q.uuid4 = V64
});
