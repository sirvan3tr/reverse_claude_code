var HlQ = U((_1G, VlQ) => {
    var {
        webidl: Z6
    } = BF(), {
        URLSerializer: zH8
    } = vU(), {
        environmentSettingsObject: ZlQ
    } = KN(), {
        staticPropertyDescriptors: Ai,
        states: IqA,
        sentCloseFrameState: CH8,
        sendHints: BrA
    } = Y1A(), {
        kWebSocketURL: YlQ,
        kReadyState: Vg1,
        kController: $H8,
        kBinaryType: GrA,
        kResponse: JlQ,
        kSentClose: UH8,
        kByteParser: wH8
    } = QqA(), {
        isConnecting: qH8,
        isEstablished: NH8,
        isClosing: LH8,
        isValidSubprotocol: OH8,
        fireEvent: XlQ
    } = ZqA(), {
        establishWebSocketConnection: MH8,
        closeWebSocketConnection: IlQ
    } = Wg1(), {
        ByteParser: RH8
    } = scQ(), {
        kEnumerableProperty: EM,
        isBlobLike: WlQ
    } = N3(), {
        getGlobalDispatcher: _H8
    } = LoA(), {
        types: KlQ
    } = LA("node:util"), {
        ErrorEvent: jH8,
        CloseEvent: TH8
    } = JZA(), {
        SendQueue: PH8
    } = GlQ();
    class CG extends EventTarget {
        #A = {
            open: null,
            error: null,
            close: null,
            message: null
        };
        #Q = 0;
        #B = "";
        #Z = "";
        #G;
        constructor(A, Q = []) {
            super();
            Z6.util.markAsUncloneable(this);
            let B = "WebSocket constructor";
            Z6.argumentLengthCheck(arguments, 1, B);
            let G = Z6.converters["DOMString or sequence<DOMString> or WebSocketInit"](Q, B, "options");
            A = Z6.converters.USVString(A, B, "url"), Q = G.protocols;
            let Z = ZlQ.settingsObject.baseUrl,
                Y;
            try {
                Y = new URL(A, Z)
            } catch (X) {
                throw new DOMException(X, "SyntaxError")
            }
            if (Y.protocol === "http:") Y.protocol = "ws:";
            else if (Y.protocol === "https:") Y.protocol = "wss:";
            if (Y.protocol !== "ws:" && Y.protocol !== "wss:") throw new DOMException(`Expected a ws: or wss: protocol, got ${Y.protocol}`, "SyntaxError");
            if (Y.hash || Y.href.endsWith("#")) throw new DOMException("Got fragment", "SyntaxError");
            if (typeof Q === "string") Q = [Q];
            if (Q.length !== new Set(Q.map((X) => X.toLowerCase())).size) throw new DOMException("Invalid Sec-WebSocket-Protocol value", "SyntaxError");
            if (Q.length > 0 && !Q.every((X) => OH8(X))) throw new DOMException("Invalid Sec-WebSocket-Protocol value", "SyntaxError");
            this[YlQ] = new URL(Y.href);
            let J = ZlQ.settingsObject;
            this[$H8] = MH8(Y, Q, J, this, (X, I) => this.#X(X, I), G), this[Vg1] = CG.CONNECTING, this[UH8] = CH8.NOT_SENT, this[GrA] = "blob"
        }
        close(A = void 0, Q = void 0) {
            Z6.brandCheck(this, CG);
            let B = "WebSocket.close";
            if (A !== void 0) A = Z6.converters["unsigned short"](A, B, "code", {
                clamp: !0
            });
            if (Q !== void 0) Q = Z6.converters.USVString(Q, B, "reason");
            if (A !== void 0) {
                if (A !== 1000 && (A < 3000 || A > 4999)) throw new DOMException("invalid code", "InvalidAccessError")
            }
            let G = 0;
            if (Q !== void 0) {
                if (G = Buffer.byteLength(Q), G > 123) throw new DOMException(`Reason must be less than 123 bytes; received ${G}`, "SyntaxError")
            }
            IlQ(this, A, Q, G)
        }
        send(A) {
            Z6.brandCheck(this, CG);
            let Q = "WebSocket.send";
            if (Z6.argumentLengthCheck(arguments, 1, Q), A = Z6.converters.WebSocketSendData(A, Q, "data"), qH8(this)) throw new DOMException("Sent before connected.", "InvalidStateError");
            if (!NH8(this) || LH8(this)) return;
            if (typeof A === "string") {
                let B = Buffer.byteLength(A);
                this.#Q += B, this.#G.add(A, () => {
                    this.#Q -= B
                }, BrA.string)
            } else if (KlQ.isArrayBuffer(A)) this.#Q += A.byteLength, this.#G.add(A, () => {
                this.#Q -= A.byteLength
            }, BrA.arrayBuffer);
            else if (ArrayBuffer.isView(A)) this.#Q += A.byteLength, this.#G.add(A, () => {
                this.#Q -= A.byteLength
            }, BrA.typedArray);
            else if (WlQ(A)) this.#Q += A.size, this.#G.add(A, () => {
                this.#Q -= A.size
            }, BrA.blob)
        }
        get readyState() {
            return Z6.brandCheck(this, CG), this[Vg1]
        }
        get bufferedAmount() {
            return Z6.brandCheck(this, CG), this.#Q
        }
        get url() {
            return Z6.brandCheck(this, CG), zH8(this[YlQ])
        }
        get extensions() {
            return Z6.brandCheck(this, CG), this.#Z
        }
        get protocol() {
            return Z6.brandCheck(this, CG), this.#B
        }
        get onopen() {
            return Z6.brandCheck(this, CG), this.#A.open
        }
        set onopen(A) {
            if (Z6.brandCheck(this, CG), this.#A.open) this.removeEventListener("open", this.#A.open);
            if (typeof A === "function") this.#A.open = A, this.addEventListener("open", A);
            else this.#A.open = null
        }
        get onerror() {
            return Z6.brandCheck(this, CG), this.#A.error
        }
        set onerror(A) {
            if (Z6.brandCheck(this, CG), this.#A.error) this.removeEventListener("error", this.#A.error);
            if (typeof A === "function") this.#A.error = A, this.addEventListener("error", A);
            else this.#A.error = null
        }
        get onclose() {
            return Z6.brandCheck(this, CG), this.#A.close
        }
        set onclose(A) {
            if (Z6.brandCheck(this, CG), this.#A.close) this.removeEventListener("close", this.#A.close);
            if (typeof A === "function") this.#A.close = A, this.addEventListener("close", A);
            else this.#A.close = null
        }
        get onmessage() {
            return Z6.brandCheck(this, CG), this.#A.message
        }
        set onmessage(A) {
            if (Z6.brandCheck(this, CG), this.#A.message) this.removeEventListener("message", this.#A.message);
            if (typeof A === "function") this.#A.message = A, this.addEventListener("message", A);
            else this.#A.message = null
        }
        get binaryType() {
            return Z6.brandCheck(this, CG), this[GrA]
        }
        set binaryType(A) {
            if (Z6.brandCheck(this, CG), A !== "blob" && A !== "arraybuffer") this[GrA] = "blob";
            else this[GrA] = A
        }
        #X(A, Q) {
            this[JlQ] = A;
            let B = new RH8(this, Q);
            B.on("drain", SH8), B.on("error", xH8.bind(this)), A.socket.ws = this, this[wH8] = B, this.#G = new PH8(A.socket), this[Vg1] = IqA.OPEN;
            let G = A.headersList.get("sec-websocket-extensions");
            if (G !== null) this.#Z = G;
            let Z = A.headersList.get("sec-websocket-protocol");
            if (Z !== null) this.#B = Z;
            XlQ("open", this)
        }
    }
    CG.CONNECTING = CG.prototype.CONNECTING = IqA.CONNECTING;
    CG.OPEN = CG.prototype.OPEN = IqA.OPEN;
    CG.CLOSING = CG.prototype.CLOSING = IqA.CLOSING;
    CG.CLOSED = CG.prototype.CLOSED = IqA.CLOSED;
    Object.defineProperties(CG.prototype, {
        CONNECTING: Ai,
        OPEN: Ai,
        CLOSING: Ai,
        CLOSED: Ai,
        url: EM,
        readyState: EM,
        bufferedAmount: EM,
        onopen: EM,
        onerror: EM,
        onclose: EM,
        close: EM,
        onmessage: EM,
        binaryType: EM,
        send: EM,
        extensions: EM,
        protocol: EM,
        [Symbol.toStringTag]: {
            value: "WebSocket",
            writable: !1,
            enumerable: !1,
            configurable: !0
        }
    });
    Object.defineProperties(CG, {
        CONNECTING: Ai,
        OPEN: Ai,
        CLOSING: Ai,
        CLOSED: Ai
    });
    Z6.converters["sequence<DOMString>"] = Z6.sequenceConverter(Z6.converters.DOMString);
    Z6.converters["DOMString or sequence<DOMString>"] = function(A, Q, B) {
        if (Z6.util.Type(A) === "Object" && Symbol.iterator in A) return Z6.converters["sequence<DOMString>"](A);
        return Z6.converters.DOMString(A, Q, B)
    };
    Z6.converters.WebSocketInit = Z6.dictionaryConverter([{
        key: "protocols",
        converter: Z6.converters["DOMString or sequence<DOMString>"],
        defaultValue: () => []
    }, {
        key: "dispatcher",
        converter: Z6.converters.any,
        defaultValue: () => _H8()
    }, {
        key: "headers",
        converter: Z6.nullableConverter(Z6.converters.HeadersInit)
    }]);
    Z6.converters["DOMString or sequence<DOMString> or WebSocketInit"] = function(A) {
        if (Z6.util.Type(A) === "Object" && !(Symbol.iterator in A)) return Z6.converters.WebSocketInit(A);
        return {
            protocols: Z6.converters["DOMString or sequence<DOMString>"](A)
        }
    };
    Z6.converters.WebSocketSendData = function(A) {
        if (Z6.util.Type(A) === "Object") {
            if (WlQ(A)) return Z6.converters.Blob(A, {
                strict: !1
            });
            if (ArrayBuffer.isView(A) || KlQ.isArrayBuffer(A)) return Z6.converters.BufferSource(A)
        }
        return Z6.converters.USVString(A)
    };

    function SH8() {
        this.ws[JlQ].socket.resume()
    }

    function xH8(A) {
        let Q, B;
        if (A instanceof TH8) Q = A.reason, B = A.code;
        else Q = A.message;
        XlQ("error", this, () => new jH8("error", {
            error: A,
            message: Q
        })), IlQ(this, B)
    }
    VlQ.exports = {
        WebSocket: CG
    }
});
