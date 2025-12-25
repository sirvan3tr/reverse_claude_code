var KI0 = U((UE2) => {
    Object.defineProperty(UE2, "__esModule", {
        value: !0
    });
    UE2.InterceptingCall = UE2.RequesterBuilder = UE2.ListenerBuilder = UE2.InterceptorConfigurationError = void 0;
    UE2.getInterceptingCall = $$5;
    var E$5 = JD(),
        VE2 = Z9A(),
        HE2 = E3(),
        DE2 = dG1();
    class cSA extends Error {
        constructor(A) {
            super(A);
            this.name = "InterceptorConfigurationError", Error.captureStackTrace(this, cSA)
        }
    }
    UE2.InterceptorConfigurationError = cSA;
    class FE2 {
        constructor() {
            this.metadata = void 0, this.message = void 0, this.status = void 0
        }
        withOnReceiveMetadata(A) {
            return this.metadata = A, this
        }
        withOnReceiveMessage(A) {
            return this.message = A, this
        }
        withOnReceiveStatus(A) {
            return this.status = A, this
        }
        build() {
            return {
                onReceiveMetadata: this.metadata,
                onReceiveMessage: this.message,
                onReceiveStatus: this.status
            }
        }
    }
    UE2.ListenerBuilder = FE2;
    class EE2 {
        constructor() {
            this.start = void 0, this.message = void 0, this.halfClose = void 0, this.cancel = void 0
        }
        withStart(A) {
            return this.start = A, this
        }
        withSendMessage(A) {
            return this.message = A, this
        }
        withHalfClose(A) {
            return this.halfClose = A, this
        }
        withCancel(A) {
            return this.cancel = A, this
        }
        build() {
            return {
                start: this.start,
                sendMessage: this.message,
                halfClose: this.halfClose,
                cancel: this.cancel
            }
        }
    }
    UE2.RequesterBuilder = EE2;
    var II0 = {
            onReceiveMetadata: (A, Q) => {
                Q(A)
            },
            onReceiveMessage: (A, Q) => {
                Q(A)
            },
            onReceiveStatus: (A, Q) => {
                Q(A)
            }
        },
        pSA = {
            start: (A, Q, B) => {
                B(A, Q)
            },
            sendMessage: (A, Q) => {
                Q(A)
            },
            halfClose: (A) => {
                A()
            },
            cancel: (A) => {
                A()
            }
        };
    class zE2 {
        constructor(A, Q) {
            var B, G, Z, Y;
            if (this.nextCall = A, this.processingMetadata = !1, this.pendingMessageContext = null, this.processingMessage = !1, this.pendingHalfClose = !1, Q) this.requester = {
                start: (B = Q.start) !== null && B !== void 0 ? B : pSA.start,
                sendMessage: (G = Q.sendMessage) !== null && G !== void 0 ? G : pSA.sendMessage,
                halfClose: (Z = Q.halfClose) !== null && Z !== void 0 ? Z : pSA.halfClose,
                cancel: (Y = Q.cancel) !== null && Y !== void 0 ? Y : pSA.cancel
            };
            else this.requester = pSA
        }
        cancelWithStatus(A, Q) {
            this.requester.cancel(() => {
                this.nextCall.cancelWithStatus(A, Q)
            })
        }
        getPeer() {
            return this.nextCall.getPeer()
        }
        processPendingMessage() {
            if (this.pendingMessageContext) this.nextCall.sendMessageWithContext(this.pendingMessageContext, this.pendingMessage), this.pendingMessageContext = null, this.pendingMessage = null
        }
        processPendingHalfClose() {
            if (this.pendingHalfClose) this.nextCall.halfClose()
        }
        start(A, Q) {
            var B, G, Z, Y, J, X;
            let I = {
                onReceiveMetadata: (G = (B = Q === null || Q === void 0 ? void 0 : Q.onReceiveMetadata) === null || B === void 0 ? void 0 : B.bind(Q)) !== null && G !== void 0 ? G : (W) => {},
                onReceiveMessage: (Y = (Z = Q === null || Q === void 0 ? void 0 : Q.onReceiveMessage) === null || Z === void 0 ? void 0 : Z.bind(Q)) !== null && Y !== void 0 ? Y : (W) => {},
                onReceiveStatus: (X = (J = Q === null || Q === void 0 ? void 0 : Q.onReceiveStatus) === null || J === void 0 ? void 0 : J.bind(Q)) !== null && X !== void 0 ? X : (W) => {}
            };
            this.processingMetadata = !0, this.requester.start(A, I, (W, K) => {
                var V, H, D;
                this.processingMetadata = !1;
                let F;
                if ((0, VE2.isInterceptingListener)(K)) F = K;
                else {
                    let E = {
                        onReceiveMetadata: (V = K.onReceiveMetadata) !== null && V !== void 0 ? V : II0.onReceiveMetadata,
                        onReceiveMessage: (H = K.onReceiveMessage) !== null && H !== void 0 ? H : II0.onReceiveMessage,
                        onReceiveStatus: (D = K.onReceiveStatus) !== null && D !== void 0 ? D : II0.onReceiveStatus
                    };
                    F = new VE2.InterceptingListenerImpl(E, I)
                }
                this.nextCall.start(W, F), this.processPendingMessage(), this.processPendingHalfClose()
            })
        }
        sendMessageWithContext(A, Q) {
            this.processingMessage = !0, this.requester.sendMessage(Q, (B) => {
                if (this.processingMessage = !1, this.processingMetadata) this.pendingMessageContext = A, this.pendingMessage = Q;
                else this.nextCall.sendMessageWithContext(A, B), this.processPendingHalfClose()
            })
        }
        sendMessage(A) {
            this.sendMessageWithContext({}, A)
        }
        startRead() {
            this.nextCall.startRead()
        }
        halfClose() {
            this.requester.halfClose(() => {
                if (this.processingMetadata || this.processingMessage) this.pendingHalfClose = !0;
                else this.nextCall.halfClose()
            })
        }
        getAuthContext() {
            return this.nextCall.getAuthContext()
        }
    }
    UE2.InterceptingCall = zE2;

    function z$5(A, Q, B) {
        var G, Z;
        let Y = (G = B.deadline) !== null && G !== void 0 ? G : 1 / 0,
            J = B.host,
            X = (Z = B.parent) !== null && Z !== void 0 ? Z : null,
            I = B.propagate_flags,
            W = B.credentials,
            K = A.createCall(Q, Y, J, X, I);
        if (W) K.setCredentials(W);
        return K
    }
    class WI0 {
        constructor(A, Q) {
            this.call = A, this.methodDefinition = Q
        }
        cancelWithStatus(A, Q) {
            this.call.cancelWithStatus(A, Q)
        }
        getPeer() {
            return this.call.getPeer()
        }
        sendMessageWithContext(A, Q) {
            let B;
            try {
                B = this.methodDefinition.requestSerialize(Q)
            } catch (G) {
                this.call.cancelWithStatus(HE2.Status.INTERNAL, `Request message serialization failure: ${(0,DE2.getErrorMessage)(G)}`);
                return
            }
            this.call.sendMessageWithContext(A, B)
        }
        sendMessage(A) {
            this.sendMessageWithContext({}, A)
        }
        start(A, Q) {
            let B = null;
            this.call.start(A, {
                onReceiveMetadata: (G) => {
                    var Z;
                    (Z = Q === null || Q === void 0 ? void 0 : Q.onReceiveMetadata) === null || Z === void 0 || Z.call(Q, G)
                },
                onReceiveMessage: (G) => {
                    var Z;
                    let Y;
                    try {
                        Y = this.methodDefinition.responseDeserialize(G)
                    } catch (J) {
                        B = {
                            code: HE2.Status.INTERNAL,
                            details: `Response message parsing error: ${(0,DE2.getErrorMessage)(J)}`,
                            metadata: new E$5.Metadata
                        }, this.call.cancelWithStatus(B.code, B.details);
                        return
                    }(Z = Q === null || Q === void 0 ? void 0 : Q.onReceiveMessage) === null || Z === void 0 || Z.call(Q, Y)
                },
                onReceiveStatus: (G) => {
                    var Z, Y;
                    if (B)(Z = Q === null || Q === void 0 ? void 0 : Q.onReceiveStatus) === null || Z === void 0 || Z.call(Q, B);
                    else(Y = Q === null || Q === void 0 ? void 0 : Q.onReceiveStatus) === null || Y === void 0 || Y.call(Q, G)
                }
            })
        }
        startRead() {
            this.call.startRead()
        }
        halfClose() {
            this.call.halfClose()
        }
        getAuthContext() {
            return this.call.getAuthContext()
        }
    }
    class CE2 extends WI0 {
        constructor(A, Q) {
            super(A, Q)
        }
        start(A, Q) {
            var B, G;
            let Z = !1,
                Y = {
                    onReceiveMetadata: (G = (B = Q === null || Q === void 0 ? void 0 : Q.onReceiveMetadata) === null || B === void 0 ? void 0 : B.bind(Q)) !== null && G !== void 0 ? G : (J) => {},
                    onReceiveMessage: (J) => {
                        var X;
                        Z = !0, (X = Q === null || Q === void 0 ? void 0 : Q.onReceiveMessage) === null || X === void 0 || X.call(Q, J)
                    },
                    onReceiveStatus: (J) => {
                        var X, I;
                        if (!Z)(X = Q === null || Q === void 0 ? void 0 : Q.onReceiveMessage) === null || X === void 0 || X.call(Q, null);
                        (I = Q === null || Q === void 0 ? void 0 : Q.onReceiveStatus) === null || I === void 0 || I.call(Q, J)
                    }
                };
            super.start(A, Y), this.call.startRead()
        }
    }
    class $E2 extends WI0 {}

    function C$5(A, Q, B) {
        let G = z$5(A, B.path, Q);
        if (B.responseStream) return new $E2(G, B);
        else return new CE2(G, B)
    }

    function $$5(A, Q, B, G) {
        if (A.clientInterceptors.length > 0 && A.clientInterceptorProviders.length > 0) throw new cSA("Both interceptors and interceptor_providers were passed as options to the client constructor. Only one of these is allowed.");
        if (A.callInterceptors.length > 0 && A.callInterceptorProviders.length > 0) throw new cSA("Both interceptors and interceptor_providers were passed as call options. Only one of these is allowed.");
        let Z = [];
        if (A.callInterceptors.length > 0 || A.callInterceptorProviders.length > 0) Z = [].concat(A.callInterceptors, A.callInterceptorProviders.map((X) => X(Q))).filter((X) => X);
        else Z = [].concat(A.clientInterceptors, A.clientInterceptorProviders.map((X) => X(Q))).filter((X) => X);
        let Y = Object.assign({}, B, {
            method_definition: Q
        });
        return Z.reduceRight((X, I) => {
            return (W) => I(W, X)
        }, (X) => C$5(G, X, Q))(Y)
    }
});
