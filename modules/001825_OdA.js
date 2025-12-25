var OdA = U((U6Q) => {
    Object.defineProperty(U6Q, "__esModule", {
        value: !0
    });
    var nq = CQ(),
        ZX4 = C5A(),
        E6Q = KCA(),
        uN1 = RdA(),
        gN1 = MdA(),
        YX4 = DU();

    function JX4(A, Q, B, G, Z, Y) {
        let {
            normalizeDepth: J = 3,
            normalizeMaxBreadth: X = 1000
        } = A, I = {
            ...Q,
            event_id: Q.event_id || B.event_id || nq.uuid4(),
            timestamp: Q.timestamp || nq.dateTimestampInSeconds()
        }, W = B.integrations || A.integrations.map((z) => z.name);
        if (XX4(I, A), IX4(I, W), Q.type === void 0) C6Q(I, A.stackParser);
        let K = KX4(G, B.captureContext);
        if (B.mechanism) nq.addExceptionMechanism(I, B.mechanism);
        let V = Z && Z.getEventProcessors ? Z.getEventProcessors() : [],
            H = uN1.getGlobalScope().getScopeData();
        if (Y) {
            let z = Y.getScopeData();
            gN1.mergeScopeData(H, z)
        }
        if (K) {
            let z = K.getScopeData();
            gN1.mergeScopeData(H, z)
        }
        let D = [...B.attachments || [], ...H.attachments];
        if (D.length) B.attachments = D;
        gN1.applyScopeDataToEvent(I, H);
        let F = [...V, ...E6Q.getGlobalEventProcessors(), ...H.eventProcessors];
        return E6Q.notifyEventProcessors(F, I, B).then((z) => {
            if (z) $6Q(z);
            if (typeof J === "number" && J > 0) return WX4(z, J, X);
            return z
        })
    }

    function XX4(A, Q) {
        let {
            environment: B,
            release: G,
            dist: Z,
            maxValueLength: Y = 250
        } = Q;
        if (!("environment" in A)) A.environment = "environment" in Q ? B : ZX4.DEFAULT_ENVIRONMENT;
        if (A.release === void 0 && G !== void 0) A.release = G;
        if (A.dist === void 0 && Z !== void 0) A.dist = Z;
        if (A.message) A.message = nq.truncate(A.message, Y);
        let J = A.exception && A.exception.values && A.exception.values[0];
        if (J && J.value) J.value = nq.truncate(J.value, Y);
        let X = A.request;
        if (X && X.url) X.url = nq.truncate(X.url, Y)
    }
    var z6Q = new WeakMap;

    function C6Q(A, Q) {
        let B = nq.GLOBAL_OBJ._sentryDebugIds;
        if (!B) return;
        let G, Z = z6Q.get(Q);
        if (Z) G = Z;
        else G = new Map, z6Q.set(Q, G);
        let Y = Object.keys(B).reduce((J, X) => {
            let I, W = G.get(X);
            if (W) I = W;
            else I = Q(X), G.set(X, I);
            for (let K = I.length - 1; K >= 0; K--) {
                let V = I[K];
                if (V.filename) {
                    J[V.filename] = B[X];
                    break
                }
            }
            return J
        }, {});
        try {
            A.exception.values.forEach((J) => {
                J.stacktrace.frames.forEach((X) => {
                    if (X.filename) X.debug_id = Y[X.filename]
                })
            })
        } catch (J) {}
    }

    function $6Q(A) {
        let Q = {};
        try {
            A.exception.values.forEach((G) => {
                G.stacktrace.frames.forEach((Z) => {
                    if (Z.debug_id) {
                        if (Z.abs_path) Q[Z.abs_path] = Z.debug_id;
                        else if (Z.filename) Q[Z.filename] = Z.debug_id;
                        delete Z.debug_id
                    }
                })
            })
        } catch (G) {}
        if (Object.keys(Q).length === 0) return;
        A.debug_meta = A.debug_meta || {}, A.debug_meta.images = A.debug_meta.images || [];
        let B = A.debug_meta.images;
        Object.keys(Q).forEach((G) => {
            B.push({
                type: "sourcemap",
                code_file: G,
                debug_id: Q[G]
            })
        })
    }

    function IX4(A, Q) {
        if (Q.length > 0) A.sdk = A.sdk || {}, A.sdk.integrations = [...A.sdk.integrations || [], ...Q]
    }

    function WX4(A, Q, B) {
        if (!A) return null;
        let G = {
            ...A,
            ...A.breadcrumbs && {
                breadcrumbs: A.breadcrumbs.map((Z) => ({
                    ...Z,
                    ...Z.data && {
                        data: nq.normalize(Z.data, Q, B)
                    }
                }))
            },
            ...A.user && {
                user: nq.normalize(A.user, Q, B)
            },
            ...A.contexts && {
                contexts: nq.normalize(A.contexts, Q, B)
            },
            ...A.extra && {
                extra: nq.normalize(A.extra, Q, B)
            }
        };
        if (A.contexts && A.contexts.trace && G.contexts) {
            if (G.contexts.trace = A.contexts.trace, A.contexts.trace.data) G.contexts.trace.data = nq.normalize(A.contexts.trace.data, Q, B)
        }
        if (A.spans) G.spans = A.spans.map((Z) => {
            let Y = YX4.spanToJSON(Z).data;
            if (Y) Z.data = nq.normalize(Y, Q, B);
            return Z
        });
        return G
    }

    function KX4(A, Q) {
        if (!Q) return A;
        let B = A ? A.clone() : new uN1.Scope;
        return B.update(Q), B
    }

    function VX4(A) {
        if (!A) return;
        if (HX4(A)) return {
            captureContext: A
        };
        if (FX4(A)) return {
            captureContext: A
        };
        return A
    }

    function HX4(A) {
        return A instanceof uN1.Scope || typeof A === "function"
    }
    var DX4 = ["user", "level", "extra", "contexts", "tags", "fingerprint", "requestSession", "propagationContext"];

    function FX4(A) {
        return Object.keys(A).some((Q) => DX4.includes(Q))
    }
    U6Q.applyDebugIds = C6Q;
    U6Q.applyDebugMeta = $6Q;
    U6Q.parseEventHintOrCaptureContext = VX4;
    U6Q.prepareEvent = JX4
});
