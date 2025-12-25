var CfQ = U((te7, zfQ) => {
    var {
        InvalidArgumentError: CX,
        NotSupportedError: u38
    } = o7(), nh = LA("node:assert"), {
        isValidHTTPToken: FfQ,
        isValidHeaderValue: HfQ,
        isStream: m38,
        destroy: d38,
        isBuffer: p38,
        isFormDataLike: c38,
        isIterable: l38,
        isBlobLike: i38,
        buildURL: n38,
        validateHandler: a38,
        getServerName: o38,
        normalizedMethodRecords: r38
    } = N3(), {
        channels: Py
    } = NGA(), {
        headerNameLowerCasedRecord: DfQ
    } = _aA(), s38 = /[^\u0021-\u00ff]/, IM = Symbol("handler");
    class EfQ {
        constructor(A, {
            path: Q,
            method: B,
            body: G,
            headers: Z,
            query: Y,
            idempotent: J,
            blocking: X,
            upgrade: I,
            headersTimeout: W,
            bodyTimeout: K,
            reset: V,
            throwOnError: H,
            expectContinue: D,
            servername: F
        }, E) {
            if (typeof Q !== "string") throw new CX("path must be a string");
            else if (Q[0] !== "/" && !(Q.startsWith("http://") || Q.startsWith("https://")) && B !== "CONNECT") throw new CX("path must be an absolute URL or start with a slash");
            else if (s38.test(Q)) throw new CX("invalid request path");
            if (typeof B !== "string") throw new CX("method must be a string");
            else if (r38[B] === void 0 && !FfQ(B)) throw new CX("invalid request method");
            if (I && typeof I !== "string") throw new CX("upgrade must be a string");
            if (W != null && (!Number.isFinite(W) || W < 0)) throw new CX("invalid headersTimeout");
            if (K != null && (!Number.isFinite(K) || K < 0)) throw new CX("invalid bodyTimeout");
            if (V != null && typeof V !== "boolean") throw new CX("invalid reset");
            if (D != null && typeof D !== "boolean") throw new CX("invalid expectContinue");
            if (this.headersTimeout = W, this.bodyTimeout = K, this.throwOnError = H === !0, this.method = B, this.abort = null, G == null) this.body = null;
            else if (m38(G)) {
                this.body = G;
                let z = this.body._readableState;
                if (!z || !z.autoDestroy) this.endHandler = function() {
                    d38(this)
                }, this.body.on("end", this.endHandler);
                this.errorHandler = ($) => {
                    if (this.abort) this.abort($);
                    else this.error = $
                }, this.body.on("error", this.errorHandler)
            } else if (p38(G)) this.body = G.byteLength ? G : null;
            else if (ArrayBuffer.isView(G)) this.body = G.buffer.byteLength ? Buffer.from(G.buffer, G.byteOffset, G.byteLength) : null;
            else if (G instanceof ArrayBuffer) this.body = G.byteLength ? Buffer.from(G) : null;
            else if (typeof G === "string") this.body = G.length ? Buffer.from(G) : null;
            else if (c38(G) || l38(G) || i38(G)) this.body = G;
            else throw new CX("body must be a string, a Buffer, a Readable stream, an iterable, or an async iterable");
            if (this.completed = !1, this.aborted = !1, this.upgrade = I || null, this.path = Y ? n38(Q, Y) : Q, this.origin = A, this.idempotent = J == null ? B === "HEAD" || B === "GET" : J, this.blocking = X == null ? !1 : X, this.reset = V == null ? null : V, this.host = null, this.contentLength = null, this.contentType = null, this.headers = [], this.expectContinue = D != null ? D : !1, Array.isArray(Z)) {
                if (Z.length % 2 !== 0) throw new CX("headers array must be even");
                for (let z = 0; z < Z.length; z += 2) xaA(this, Z[z], Z[z + 1])
            } else if (Z && typeof Z === "object")
                if (Z[Symbol.iterator])
                    for (let z of Z) {
                        if (!Array.isArray(z) || z.length !== 2) throw new CX("headers must be in key-value pair format");
                        xaA(this, z[0], z[1])
                    } else {
                        let z = Object.keys(Z);
                        for (let $ = 0; $ < z.length; ++$) xaA(this, z[$], Z[z[$]])
                    } else if (Z != null) throw new CX("headers must be an object or an array");
            if (a38(E, B, I), this.servername = F || o38(this.host), this[IM] = E, Py.create.hasSubscribers) Py.create.publish({
                request: this
            })
        }
        onBodySent(A) {
            if (this[IM].onBodySent) try {
                return this[IM].onBodySent(A)
            } catch (Q) {
                this.abort(Q)
            }
        }
        onRequestSent() {
            if (Py.bodySent.hasSubscribers) Py.bodySent.publish({
                request: this
            });
            if (this[IM].onRequestSent) try {
                return this[IM].onRequestSent()
            } catch (A) {
                this.abort(A)
            }
        }
        onConnect(A) {
            if (nh(!this.aborted), nh(!this.completed), this.error) A(this.error);
            else return this.abort = A, this[IM].onConnect(A)
        }
        onResponseStarted() {
            return this[IM].onResponseStarted?.()
        }
        onHeaders(A, Q, B, G) {
            if (nh(!this.aborted), nh(!this.completed), Py.headers.hasSubscribers) Py.headers.publish({
                request: this,
                response: {
                    statusCode: A,
                    headers: Q,
                    statusText: G
                }
            });
            try {
                return this[IM].onHeaders(A, Q, B, G)
            } catch (Z) {
                this.abort(Z)
            }
        }
        onData(A) {
            nh(!this.aborted), nh(!this.completed);
            try {
                return this[IM].onData(A)
            } catch (Q) {
                return this.abort(Q), !1
            }
        }
        onUpgrade(A, Q, B) {
            return nh(!this.aborted), nh(!this.completed), this[IM].onUpgrade(A, Q, B)
        }
        onComplete(A) {
            if (this.onFinally(), nh(!this.aborted), this.completed = !0, Py.trailers.hasSubscribers) Py.trailers.publish({
                request: this,
                trailers: A
            });
            try {
                return this[IM].onComplete(A)
            } catch (Q) {
                this.onError(Q)
            }
        }
        onError(A) {
            if (this.onFinally(), Py.error.hasSubscribers) Py.error.publish({
                request: this,
                error: A
            });
            if (this.aborted) return;
            return this.aborted = !0, this[IM].onError(A)
        }
        onFinally() {
            if (this.errorHandler) this.body.off("error", this.errorHandler), this.errorHandler = null;
            if (this.endHandler) this.body.off("end", this.endHandler), this.endHandler = null
        }
        addHeader(A, Q) {
            return xaA(this, A, Q), this
        }
    }

    function xaA(A, Q, B) {
        if (B && (typeof B === "object" && !Array.isArray(B))) throw new CX(`invalid ${Q} header`);
        else if (B === void 0) return;
        let G = DfQ[Q];
        if (G === void 0) {
            if (G = Q.toLowerCase(), DfQ[G] === void 0 && !FfQ(G)) throw new CX("invalid header key")
        }
        if (Array.isArray(B)) {
            let Z = [];
            for (let Y = 0; Y < B.length; Y++)
                if (typeof B[Y] === "string") {
                    if (!HfQ(B[Y])) throw new CX(`invalid ${Q} header`);
                    Z.push(B[Y])
                } else if (B[Y] === null) Z.push("");
            else if (typeof B[Y] === "object") throw new CX(`invalid ${Q} header`);
            else Z.push(`${B[Y]}`);
            B = Z
        } else if (typeof B === "string") {
            if (!HfQ(B)) throw new CX(`invalid ${Q} header`)
        } else if (B === null) B = "";
        else B = `${B}`;
        if (A.host === null && G === "host") {
            if (typeof B !== "string") throw new CX("invalid host header");
            A.host = B
        } else if (A.contentLength === null && G === "content-length") {
            if (A.contentLength = parseInt(B, 10), !Number.isFinite(A.contentLength)) throw new CX("invalid content-length header")
        } else if (A.contentType === null && G === "content-type") A.contentType = B, A.headers.push(Q, B);
        else if (G === "transfer-encoding" || G === "keep-alive" || G === "upgrade") throw new CX(`invalid ${G} header`);
        else if (G === "connection") {
            let Z = typeof B === "string" ? B.toLowerCase() : null;
            if (Z !== "close" && Z !== "keep-alive") throw new CX("invalid connection header");
            if (Z === "close") A.reset = !0
        } else if (G === "expect") throw new u38("expect header not supported");
        else A.headers.push(Q, B)
    }
    zfQ.exports = EfQ
});
