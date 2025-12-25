var u32 = U((h32) => {
    Object.defineProperty(h32, "__esModule", {
        value: !0
    });
    h32.ReadableStreamMessageReader = h32.AbstractMessageReader = h32.MessageReader = void 0;
    var RZ0 = Do(),
        WKA = XKA(),
        MZ0 = IKA(),
        w35 = OZ0(),
        b32;
    (function(A) {
        function Q(B) {
            let G = B;
            return G && WKA.func(G.listen) && WKA.func(G.dispose) && WKA.func(G.onError) && WKA.func(G.onClose) && WKA.func(G.onPartialMessage)
        }
        A.is = Q
    })(b32 || (h32.MessageReader = b32 = {}));
    class jZ0 {
        constructor() {
            this.errorEmitter = new MZ0.Emitter, this.closeEmitter = new MZ0.Emitter, this.partialMessageEmitter = new MZ0.Emitter
        }
        dispose() {
            this.errorEmitter.dispose(), this.closeEmitter.dispose()
        }
        get onError() {
            return this.errorEmitter.event
        }
        fireError(A) {
            this.errorEmitter.fire(this.asError(A))
        }
        get onClose() {
            return this.closeEmitter.event
        }
        fireClose() {
            this.closeEmitter.fire(void 0)
        }
        get onPartialMessage() {
            return this.partialMessageEmitter.event
        }
        firePartialMessage(A) {
            this.partialMessageEmitter.fire(A)
        }
        asError(A) {
            if (A instanceof Error) return A;
            else return Error(`Reader received error. Reason: ${WKA.string(A.message)?A.message:"unknown"}`)
        }
    }
    h32.AbstractMessageReader = jZ0;
    var _Z0;
    (function(A) {
        function Q(B) {
            let G, Z, Y, J = new Map,
                X, I = new Map;
            if (B === void 0 || typeof B === "string") G = B ?? "utf-8";
            else {
                if (G = B.charset ?? "utf-8", B.contentDecoder !== void 0) Y = B.contentDecoder, J.set(Y.name, Y);
                if (B.contentDecoders !== void 0)
                    for (let W of B.contentDecoders) J.set(W.name, W);
                if (B.contentTypeDecoder !== void 0) X = B.contentTypeDecoder, I.set(X.name, X);
                if (B.contentTypeDecoders !== void 0)
                    for (let W of B.contentTypeDecoders) I.set(W.name, W)
            }
            if (X === void 0) X = (0, RZ0.default)().applicationJson.decoder, I.set(X.name, X);
            return {
                charset: G,
                contentDecoder: Y,
                contentDecoders: J,
                contentTypeDecoder: X,
                contentTypeDecoders: I
            }
        }
        A.fromOptions = Q
    })(_Z0 || (_Z0 = {}));
    class f32 extends jZ0 {
        constructor(A, Q) {
            super();
            this.readable = A, this.options = _Z0.fromOptions(Q), this.buffer = (0, RZ0.default)().messageBuffer.create(this.options.charset), this._partialMessageTimeout = 1e4, this.nextMessageLength = -1, this.messageToken = 0, this.readSemaphore = new w35.Semaphore(1)
        }
        set partialMessageTimeout(A) {
            this._partialMessageTimeout = A
        }
        get partialMessageTimeout() {
            return this._partialMessageTimeout
        }
        listen(A) {
            this.nextMessageLength = -1, this.messageToken = 0, this.partialMessageTimer = void 0, this.callback = A;
            let Q = this.readable.onData((B) => {
                this.onData(B)
            });
            return this.readable.onError((B) => this.fireError(B)), this.readable.onClose(() => this.fireClose()), Q
        }
        onData(A) {
            try {
                this.buffer.append(A);
                while (!0) {
                    if (this.nextMessageLength === -1) {
                        let B = this.buffer.tryReadHeaders(!0);
                        if (!B) return;
                        let G = B.get("content-length");
                        if (!G) {
                            this.fireError(Error(`Header must provide a Content-Length property.
${JSON.stringify(Object.fromEntries(B))}`));
                            return
                        }
                        let Z = parseInt(G);
                        if (isNaN(Z)) {
                            this.fireError(Error(`Content-Length value must be a number. Got ${G}`));
                            return
                        }
                        this.nextMessageLength = Z
                    }
                    let Q = this.buffer.tryReadBody(this.nextMessageLength);
                    if (Q === void 0) {
                        this.setPartialMessageTimer();
                        return
                    }
                    this.clearPartialMessageTimer(), this.nextMessageLength = -1, this.readSemaphore.lock(async () => {
                        let B = this.options.contentDecoder !== void 0 ? await this.options.contentDecoder.decode(Q) : Q,
                            G = await this.options.contentTypeDecoder.decode(B, this.options);
                        this.callback(G)
                    }).catch((B) => {
                        this.fireError(B)
                    })
                }
            } catch (Q) {
                this.fireError(Q)
            }
        }
        clearPartialMessageTimer() {
            if (this.partialMessageTimer) this.partialMessageTimer.dispose(), this.partialMessageTimer = void 0
        }
        setPartialMessageTimer() {
            if (this.clearPartialMessageTimer(), this._partialMessageTimeout <= 0) return;
            this.partialMessageTimer = (0, RZ0.default)().timer.setTimeout((A, Q) => {
                if (this.partialMessageTimer = void 0, A === this.messageToken) this.firePartialMessage({
                    messageToken: A,
                    waitingTime: Q
                }), this.setPartialMessageTimer()
            }, this._partialMessageTimeout, this.messageToken, this._partialMessageTimeout)
        }
    }
    h32.ReadableStreamMessageReader = f32
});
