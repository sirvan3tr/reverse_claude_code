var EcA = U((kIQ) => {
    Object.defineProperty(kIQ, "__esModule", {
        value: !0
    });
    kIQ.Diagnostics = void 0;
    var FcA = new Map,
        eO1 = "start",
        AM1 = "end",
        nx4 = "statsig::diagnostics";
    kIQ.Diagnostics = {
        _getMarkers: (A) => {
            return FcA.get(A)
        },
        _markInitOverallStart: (A) => {
            Q7A(A, A7A({}, eO1, "overall"))
        },
        _markInitOverallEnd: (A, Q, B) => {
            Q7A(A, A7A({
                success: Q,
                error: Q ? void 0 : {
                    name: "InitializeError",
                    message: "Failed to initialize"
                },
                evaluationDetails: B
            }, AM1, "overall"))
        },
        _markInitNetworkReqStart: (A, Q) => {
            Q7A(A, A7A(Q, eO1, "initialize", "network_request"))
        },
        _markInitNetworkReqEnd: (A, Q) => {
            Q7A(A, A7A(Q, AM1, "initialize", "network_request"))
        },
        _markInitProcessStart: (A) => {
            Q7A(A, A7A({}, eO1, "initialize", "process"))
        },
        _markInitProcessEnd: (A, Q) => {
            Q7A(A, A7A(Q, AM1, "initialize", "process"))
        },
        _clearMarkers: (A) => {
            FcA.delete(A)
        },
        _formatError(A) {
            if (!(A && typeof A === "object")) return;
            return {
                code: QM1(A, "code"),
                name: QM1(A, "name"),
                message: QM1(A, "message")
            }
        },
        _getDiagnosticsData(A, Q, B, G) {
            var Z;
            return {
                success: (A === null || A === void 0 ? void 0 : A.ok) === !0,
                statusCode: A === null || A === void 0 ? void 0 : A.status,
                sdkRegion: (Z = A === null || A === void 0 ? void 0 : A.headers) === null || Z === void 0 ? void 0 : Z.get("x-statsig-region"),
                isDelta: B.includes('"is_delta":true') === !0 ? !0 : void 0,
                attempt: Q,
                error: kIQ.Diagnostics._formatError(G)
            }
        },
        _enqueueDiagnosticsEvent(A, Q, B, G) {
            let Z = kIQ.Diagnostics._getMarkers(B);
            if (Z == null || Z.length <= 0) return -1;
            let Y = Z[Z.length - 1].timestamp - Z[0].timestamp;
            kIQ.Diagnostics._clearMarkers(B);
            let J = ax4(A, {
                context: "initialize",
                markers: Z.slice(),
                statsigOptions: G
            });
            return Q.enqueue(J), Y
        }
    };

    function A7A(A, Q, B, G) {
        return Object.assign({
            key: B,
            action: Q,
            step: G,
            timestamp: Date.now()
        }, A)
    }

    function ax4(A, Q) {
        return {
            eventName: nx4,
            user: A,
            value: null,
            metadata: Q,
            time: Date.now()
        }
    }

    function Q7A(A, Q) {
        var B;
        let G = (B = FcA.get(A)) !== null && B !== void 0 ? B : [];
        G.push(Q), FcA.set(A, G)
    }

    function QM1(A, Q) {
        if (Q in A) return A[Q];
        return
    }
});
