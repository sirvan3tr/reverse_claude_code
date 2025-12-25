var Hh1 = U((xAG, iuQ) => {
    var muQ = LA("node:assert"),
        {
            Readable: bJ8
        } = LA("node:stream"),
        {
            RequestAbortedError: duQ,
            NotSupportedError: fJ8,
            InvalidArgumentError: hJ8,
            AbortError: Ih1
        } = o7(),
        puQ = N3(),
        {
            ReadableStreamFrom: gJ8
        } = N3(),
        VN = Symbol("kConsume"),
        uwA = Symbol("kReading"),
        nl = Symbol("kBody"),
        fuQ = Symbol("kAbort"),
        cuQ = Symbol("kContentType"),
        huQ = Symbol("kContentLength"),
        uJ8 = () => {};
    class luQ extends bJ8 {
        constructor({
            resume: A,
            abort: Q,
            contentType: B = "",
            contentLength: G,
            highWaterMark: Z = 65536
        }) {
            super({
                autoDestroy: !0,
                read: A,
                highWaterMark: Z
            });
            this._readableState.dataEmitted = !1, this[fuQ] = Q, this[VN] = null, this[nl] = null, this[cuQ] = B, this[huQ] = G, this[uwA] = !1
        }
        destroy(A) {
            if (!A && !this._readableState.endEmitted) A = new duQ;
            if (A) this[fuQ]();
            return super.destroy(A)
        }
        _destroy(A, Q) {
            if (!this[uwA]) setImmediate(() => {
                Q(A)
            });
            else Q(A)
        }
        on(A, ...Q) {
            if (A === "data" || A === "readable") this[uwA] = !0;
            return super.on(A, ...Q)
        }
        addListener(A, ...Q) {
            return this.on(A, ...Q)
        }
        off(A, ...Q) {
            let B = super.off(A, ...Q);
            if (A === "data" || A === "readable") this[uwA] = this.listenerCount("data") > 0 || this.listenerCount("readable") > 0;
            return B
        }
        removeListener(A, ...Q) {
            return this.off(A, ...Q)
        }
        push(A) {
            if (this[VN] && A !== null) return Kh1(this[VN], A), this[uwA] ? super.push(A) : !0;
            return super.push(A)
        }
        async text() {
            return mwA(this, "text")
        }
        async json() {
            return mwA(this, "json")
        }
        async blob() {
            return mwA(this, "blob")
        }
        async bytes() {
            return mwA(this, "bytes")
        }
        async arrayBuffer() {
            return mwA(this, "arrayBuffer")
        }
        async formData() {
            throw new fJ8
        }
        get bodyUsed() {
            return puQ.isDisturbed(this)
        }
        get body() {
            if (!this[nl]) {
                if (this[nl] = gJ8(this), this[VN]) this[nl].getReader(), muQ(this[nl].locked)
            }
            return this[nl]
        }
        async dump(A) {
            let Q = Number.isFinite(A?.limit) ? A.limit : 131072,
                B = A?.signal;
            if (B != null && (typeof B !== "object" || !("aborted" in B))) throw new hJ8("signal must be an AbortSignal");
            if (B?.throwIfAborted(), this._readableState.closeEmitted) return null;
            return await new Promise((G, Z) => {
                if (this[huQ] > Q) this.destroy(new Ih1);
                let Y = () => {
                    this.destroy(B.reason ?? new Ih1)
                };
                B?.addEventListener("abort", Y), this.on("close", function() {
                    if (B?.removeEventListener("abort", Y), B?.aborted) Z(B.reason ?? new Ih1);
                    else G(null)
                }).on("error", uJ8).on("data", function(J) {
                    if (Q -= J.length, Q <= 0) this.destroy()
                }).resume()
            })
        }
    }

    function mJ8(A) {
        return A[nl] && A[nl].locked === !0 || A[VN]
    }

    function dJ8(A) {
        return puQ.isDisturbed(A) || mJ8(A)
    }
    async function mwA(A, Q) {
        return muQ(!A[VN]), new Promise((B, G) => {
            if (dJ8(A)) {
                let Z = A._readableState;
                if (Z.destroyed && Z.closeEmitted === !1) A.on("error", (Y) => {
                    G(Y)
                }).on("close", () => {
                    G(TypeError("unusable"))
                });
                else G(Z.errored ?? TypeError("unusable"))
            } else queueMicrotask(() => {
                A[VN] = {
                    type: Q,
                    stream: A,
                    resolve: B,
                    reject: G,
                    length: 0,
                    body: []
                }, A.on("error", function(Z) {
                    Vh1(this[VN], Z)
                }).on("close", function() {
                    if (this[VN].body !== null) Vh1(this[VN], new duQ)
                }), pJ8(A[VN])
            })
        })
    }

    function pJ8(A) {
        if (A.body === null) return;
        let {
            _readableState: Q
        } = A.stream;
        if (Q.bufferIndex) {
            let B = Q.bufferIndex,
                G = Q.buffer.length;
            for (let Z = B; Z < G; Z++) Kh1(A, Q.buffer[Z])
        } else
            for (let B of Q.buffer) Kh1(A, B);
        if (Q.endEmitted) uuQ(this[VN]);
        else A.stream.on("end", function() {
            uuQ(this[VN])
        });
        A.stream.resume();
        while (A.stream.read() != null);
    }

    function Wh1(A, Q) {
        if (A.length === 0 || Q === 0) return "";
        let B = A.length === 1 ? A[0] : Buffer.concat(A, Q),
            G = B.length,
            Z = G > 2 && B[0] === 239 && B[1] === 187 && B[2] === 191 ? 3 : 0;
        return B.utf8Slice(Z, G)
    }

    function guQ(A, Q) {
        if (A.length === 0 || Q === 0) return new Uint8Array(0);
        if (A.length === 1) return new Uint8Array(A[0]);
        let B = new Uint8Array(Buffer.allocUnsafeSlow(Q).buffer),
            G = 0;
        for (let Z = 0; Z < A.length; ++Z) {
            let Y = A[Z];
            B.set(Y, G), G += Y.length
        }
        return B
    }

    function uuQ(A) {
        let {
            type: Q,
            body: B,
            resolve: G,
            stream: Z,
            length: Y
        } = A;
        try {
            if (Q === "text") G(Wh1(B, Y));
            else if (Q === "json") G(JSON.parse(Wh1(B, Y)));
            else if (Q === "arrayBuffer") G(guQ(B, Y).buffer);
            else if (Q === "blob") G(new Blob(B, {
                type: Z[cuQ]
            }));
            else if (Q === "bytes") G(guQ(B, Y));
            Vh1(A)
        } catch (J) {
            Z.destroy(J)
        }
    }

    function Kh1(A, Q) {
        A.length += Q.length, A.body.push(Q)
    }

    function Vh1(A, Q) {
        if (A.body === null) return;
        if (Q) A.reject(Q);
        else A.resolve();
        A.type = null, A.stream = null, A.resolve = null, A.reject = null, A.length = 0, A.body = null
    }
    iuQ.exports = {
        Readable: luQ,
        chunksDecode: Wh1
    }
});
