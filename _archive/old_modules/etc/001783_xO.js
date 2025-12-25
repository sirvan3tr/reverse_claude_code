var xO = U((c2Q) => {
    Object.defineProperty(c2Q, "__esModule", {
        value: !0
    });
    var C44 = yq1(),
        $44 = mx(),
        D5A = SO(),
        U44 = Fj(),
        h2Q = szA();

    function w44(A, Q, B) {
        if (!(Q in A)) return;
        let G = A[Q],
            Z = B(G);
        if (typeof Z === "function") d2Q(Z, G);
        A[Q] = Z
    }

    function m2Q(A, Q, B) {
        try {
            Object.defineProperty(A, Q, {
                value: B,
                writable: !0,
                configurable: !0
            })
        } catch (G) {
            $44.DEBUG_BUILD && U44.logger.log(`Failed to add non-enumerable property "${Q}" to object`, A)
        }
    }

    function d2Q(A, Q) {
        try {
            let B = Q.prototype || {};
            A.prototype = Q.prototype = B, m2Q(A, "__sentry_original__", Q)
        } catch (B) {}
    }

    function q44(A) {
        return A.__sentry_original__
    }

    function N44(A) {
        return Object.keys(A).map((Q) => `${encodeURIComponent(Q)}=${encodeURIComponent(A[Q])}`).join("&")
    }

    function p2Q(A) {
        if (D5A.isError(A)) return {
            message: A.message,
            name: A.name,
            stack: A.stack,
            ...u2Q(A)
        };
        else if (D5A.isEvent(A)) {
            let Q = {
                type: A.type,
                target: g2Q(A.target),
                currentTarget: g2Q(A.currentTarget),
                ...u2Q(A)
            };
            if (typeof CustomEvent < "u" && D5A.isInstanceOf(A, CustomEvent)) Q.detail = A.detail;
            return Q
        } else return A
    }

    function g2Q(A) {
        try {
            return D5A.isElement(A) ? C44.htmlTreeAsString(A) : Object.prototype.toString.call(A)
        } catch (Q) {
            return "<unknown>"
        }
    }

    function u2Q(A) {
        if (typeof A === "object" && A !== null) {
            let Q = {};
            for (let B in A)
                if (Object.prototype.hasOwnProperty.call(A, B)) Q[B] = A[B];
            return Q
        } else return {}
    }

    function L44(A, Q = 40) {
        let B = Object.keys(p2Q(A));
        if (B.sort(), !B.length) return "[object has no keys]";
        if (B[0].length >= Q) return h2Q.truncate(B[0], Q);
        for (let G = B.length; G > 0; G--) {
            let Z = B.slice(0, G).join(", ");
            if (Z.length > Q) continue;
            if (G === B.length) return Z;
            return h2Q.truncate(Z, Q)
        }
        return ""
    }

    function O44(A) {
        return gq1(A, new Map)
    }

    function gq1(A, Q) {
        if (M44(A)) {
            let B = Q.get(A);
            if (B !== void 0) return B;
            let G = {};
            Q.set(A, G);
            for (let Z of Object.keys(A))
                if (typeof A[Z] < "u") G[Z] = gq1(A[Z], Q);
            return G
        }
        if (Array.isArray(A)) {
            let B = Q.get(A);
            if (B !== void 0) return B;
            let G = [];
            return Q.set(A, G), A.forEach((Z) => {
                G.push(gq1(Z, Q))
            }), G
        }
        return A
    }

    function M44(A) {
        if (!D5A.isPlainObject(A)) return !1;
        try {
            let Q = Object.getPrototypeOf(A).constructor.name;
            return !Q || Q === "Object"
        } catch (Q) {
            return !0
        }
    }

    function R44(A) {
        let Q;
        switch (!0) {
            case (A === void 0 || A === null):
                Q = new String(A);
                break;
            case (typeof A === "symbol" || typeof A === "bigint"):
                Q = Object(A);
                break;
            case D5A.isPrimitive(A):
                Q = new A.constructor(A);
                break;
            default:
                Q = A;
                break
        }
        return Q
    }
    c2Q.addNonEnumerableProperty = m2Q;
    c2Q.convertToPlainObject = p2Q;
    c2Q.dropUndefinedKeys = O44;
    c2Q.extractExceptionKeysForMessage = L44;
    c2Q.fill = w44;
    c2Q.getOriginalFunction = q44;
    c2Q.markFunctionWrapped = d2Q;
    c2Q.objectify = R44;
    c2Q.urlEncode = N44
});
