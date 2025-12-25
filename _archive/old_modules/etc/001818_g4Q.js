var g4Q = U((h4Q) => {
    Object.defineProperty(h4Q, "__esModule", {
        value: !0
    });
    var MN1 = SO(),
        b4Q = ezA(),
        R74 = GCA(),
        _74 = xO();

    function RN1(A, Q) {
        return A(Q.stack || "", 1)
    }

    function f4Q(A, Q) {
        let B = {
                type: Q.name || Q.constructor.name,
                value: Q.message
            },
            G = RN1(A, Q);
        if (G.length) B.stacktrace = {
            frames: G
        };
        return B
    }

    function j74(A) {
        if ("name" in A && typeof A.name === "string") {
            let Q = `'${A.name}' captured as exception`;
            if ("message" in A && typeof A.message === "string") Q += ` with message '${A.message}'`;
            return Q
        } else if ("message" in A && typeof A.message === "string") return A.message;
        else return `Object captured as exception with keys: ${_74.extractExceptionKeysForMessage(A)}`
    }

    function T74(A, Q, B, G) {
        let Z = typeof A === "function" ? A().getClient() : A,
            Y = B,
            X = G && G.data && G.data.mechanism || {
                handled: !0,
                type: "generic"
            },
            I;
        if (!MN1.isError(B)) {
            if (MN1.isPlainObject(B)) {
                let K = Z && Z.getOptions().normalizeDepth;
                I = {
                    ["__serialized__"]: R74.normalizeToSize(B, K)
                };
                let V = j74(B);
                Y = G && G.syntheticException || Error(V), Y.message = V
            } else Y = G && G.syntheticException || Error(B), Y.message = B;
            X.synthetic = !0
        }
        let W = {
            exception: {
                values: [f4Q(Q, Y)]
            }
        };
        if (I) W.extra = I;
        return b4Q.addExceptionTypeValue(W, void 0, void 0), b4Q.addExceptionMechanism(W, X), {
            ...W,
            event_id: G && G.event_id
        }
    }

    function P74(A, Q, B = "info", G, Z) {
        let Y = {
            event_id: G && G.event_id,
            level: B
        };
        if (Z && G && G.syntheticException) {
            let J = RN1(A, G.syntheticException);
            if (J.length) Y.exception = {
                values: [{
                    value: Q,
                    stacktrace: {
                        frames: J
                    }
                }]
            }
        }
        if (MN1.isParameterizedString(Q)) {
            let {
                __sentry_template_string__: J,
                __sentry_template_values__: X
            } = Q;
            return Y.logentry = {
                message: J,
                params: X
            }, Y
        }
        return Y.message = Q, Y
    }
    h4Q.eventFromMessage = P74;
    h4Q.eventFromUnknownInput = T74;
    h4Q.exceptionFromError = f4Q;
    h4Q.parseStackFrames = RN1
});
