var jNA = U((GZG, zXB) => {
    var _NA = LA("zlib"),
        HXB = RNA(),
        zr8 = VXB(),
        {
            kStatusCode: DXB
        } = Og(),
        Cr8 = Buffer[Symbol.species],
        $r8 = Buffer.from([0, 0, 255, 255]),
        OtA = Symbol("permessage-deflate"),
        Mg = Symbol("total-length"),
        WYA = Symbol("callback"),
        qi = Symbol("buffers"),
        KYA = Symbol("error"),
        LtA;
    class FXB {
        constructor(A, Q, B) {
            if (this._maxPayload = B | 0, this._options = A || {}, this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024, this._isServer = !!Q, this._deflate = null, this._inflate = null, this.params = null, !LtA) {
                let G = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
                LtA = new zr8(G)
            }
        }
        static get extensionName() {
            return "permessage-deflate"
        }
        offer() {
            let A = {};
            if (this._options.serverNoContextTakeover) A.server_no_context_takeover = !0;
            if (this._options.clientNoContextTakeover) A.client_no_context_takeover = !0;
            if (this._options.serverMaxWindowBits) A.server_max_window_bits = this._options.serverMaxWindowBits;
            if (this._options.clientMaxWindowBits) A.client_max_window_bits = this._options.clientMaxWindowBits;
            else if (this._options.clientMaxWindowBits == null) A.client_max_window_bits = !0;
            return A
        }
        accept(A) {
            return A = this.normalizeParams(A), this.params = this._isServer ? this.acceptAsServer(A) : this.acceptAsClient(A), this.params
        }
        cleanup() {
            if (this._inflate) this._inflate.close(), this._inflate = null;
            if (this._deflate) {
                let A = this._deflate[WYA];
                if (this._deflate.close(), this._deflate = null, A) A(Error("The deflate stream was closed while data was being processed"))
            }
        }
        acceptAsServer(A) {
            let Q = this._options,
                B = A.find((G) => {
                    if (Q.serverNoContextTakeover === !1 && G.server_no_context_takeover || G.server_max_window_bits && (Q.serverMaxWindowBits === !1 || typeof Q.serverMaxWindowBits === "number" && Q.serverMaxWindowBits > G.server_max_window_bits) || typeof Q.clientMaxWindowBits === "number" && !G.client_max_window_bits) return !1;
                    return !0
                });
            if (!B) throw Error("None of the extension offers can be accepted");
            if (Q.serverNoContextTakeover) B.server_no_context_takeover = !0;
            if (Q.clientNoContextTakeover) B.client_no_context_takeover = !0;
            if (typeof Q.serverMaxWindowBits === "number") B.server_max_window_bits = Q.serverMaxWindowBits;
            if (typeof Q.clientMaxWindowBits === "number") B.client_max_window_bits = Q.clientMaxWindowBits;
            else if (B.client_max_window_bits === !0 || Q.clientMaxWindowBits === !1) delete B.client_max_window_bits;
            return B
        }
        acceptAsClient(A) {
            let Q = A[0];
            if (this._options.clientNoContextTakeover === !1 && Q.client_no_context_takeover) throw Error('Unexpected parameter "client_no_context_takeover"');
            if (!Q.client_max_window_bits) {
                if (typeof this._options.clientMaxWindowBits === "number") Q.client_max_window_bits = this._options.clientMaxWindowBits
            } else if (this._options.clientMaxWindowBits === !1 || typeof this._options.clientMaxWindowBits === "number" && Q.client_max_window_bits > this._options.clientMaxWindowBits) throw Error('Unexpected or invalid parameter "client_max_window_bits"');
            return Q
        }
        normalizeParams(A) {
            return A.forEach((Q) => {
                Object.keys(Q).forEach((B) => {
                    let G = Q[B];
                    if (G.length > 1) throw Error(`Parameter "${B}" must have only a single value`);
                    if (G = G[0], B === "client_max_window_bits") {
                        if (G !== !0) {
                            let Z = +G;
                            if (!Number.isInteger(Z) || Z < 8 || Z > 15) throw TypeError(`Invalid value for parameter "${B}": ${G}`);
                            G = Z
                        } else if (!this._isServer) throw TypeError(`Invalid value for parameter "${B}": ${G}`)
                    } else if (B === "server_max_window_bits") {
                        let Z = +G;
                        if (!Number.isInteger(Z) || Z < 8 || Z > 15) throw TypeError(`Invalid value for parameter "${B}": ${G}`);
                        G = Z
                    } else if (B === "client_no_context_takeover" || B === "server_no_context_takeover") {
                        if (G !== !0) throw TypeError(`Invalid value for parameter "${B}": ${G}`)
                    } else throw Error(`Unknown parameter "${B}"`);
                    Q[B] = G
                })
            }), A
        }
        decompress(A, Q, B) {
            LtA.add((G) => {
                this._decompress(A, Q, (Z, Y) => {
                    G(), B(Z, Y)
                })
            })
        }
        compress(A, Q, B) {
            LtA.add((G) => {
                this._compress(A, Q, (Z, Y) => {
                    G(), B(Z, Y)
                })
            })
        }
        _decompress(A, Q, B) {
            let G = this._isServer ? "client" : "server";
            if (!this._inflate) {
                let Z = `${G}_max_window_bits`,
                    Y = typeof this.params[Z] !== "number" ? _NA.Z_DEFAULT_WINDOWBITS : this.params[Z];
                this._inflate = _NA.createInflateRaw({
                    ...this._options.zlibInflateOptions,
                    windowBits: Y
                }), this._inflate[OtA] = this, this._inflate[Mg] = 0, this._inflate[qi] = [], this._inflate.on("error", wr8), this._inflate.on("data", EXB)
            }
            if (this._inflate[WYA] = B, this._inflate.write(A), Q) this._inflate.write($r8);
            this._inflate.flush(() => {
                let Z = this._inflate[KYA];
                if (Z) {
                    this._inflate.close(), this._inflate = null, B(Z);
                    return
                }
                let Y = HXB.concat(this._inflate[qi], this._inflate[Mg]);
                if (this._inflate._readableState.endEmitted) this._inflate.close(), this._inflate = null;
                else if (this._inflate[Mg] = 0, this._inflate[qi] = [], Q && this.params[`${G}_no_context_takeover`]) this._inflate.reset();
                B(null, Y)
            })
        }
        _compress(A, Q, B) {
            let G = this._isServer ? "server" : "client";
            if (!this._deflate) {
                let Z = `${G}_max_window_bits`,
                    Y = typeof this.params[Z] !== "number" ? _NA.Z_DEFAULT_WINDOWBITS : this.params[Z];
                this._deflate = _NA.createDeflateRaw({
                    ...this._options.zlibDeflateOptions,
                    windowBits: Y
                }), this._deflate[Mg] = 0, this._deflate[qi] = [], this._deflate.on("data", Ur8)
            }
            this._deflate[WYA] = B, this._deflate.write(A), this._deflate.flush(_NA.Z_SYNC_FLUSH, () => {
                if (!this._deflate) return;
                let Z = HXB.concat(this._deflate[qi], this._deflate[Mg]);
                if (Q) Z = new Cr8(Z.buffer, Z.byteOffset, Z.length - 4);
                if (this._deflate[WYA] = null, this._deflate[Mg] = 0, this._deflate[qi] = [], Q && this.params[`${G}_no_context_takeover`]) this._deflate.reset();
                B(null, Z)
            })
        }
    }
    zXB.exports = FXB;

    function Ur8(A) {
        this[qi].push(A), this[Mg] += A.length
    }

    function EXB(A) {
        if (this[Mg] += A.length, this[OtA]._maxPayload < 1 || this[Mg] <= this[OtA]._maxPayload) {
            this[qi].push(A);
            return
        }
        this[KYA] = RangeError("Max payload size exceeded"), this[KYA].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH", this[KYA][DXB] = 1009, this.removeListener("data", EXB), this.reset()
    }

    function wr8(A) {
        if (this[OtA]._inflate = null, this[KYA]) {
            this[WYA](this[KYA]);
            return
        }
        A[DXB] = 1007, this[WYA](A)
    }
});
