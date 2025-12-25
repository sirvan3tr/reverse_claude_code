var FoA = U((PAG, yuQ) => {
    var cGA = LA("node:assert"),
        {
            kRetryHandlerDefaultRetry: PuQ
        } = bJ(),
        {
            RequestRetryError: gwA
        } = o7(),
        {
            isDisturbed: SuQ,
            parseHeaders: SJ8,
            parseRangeHeader: xuQ,
            wrapRequestBody: xJ8
        } = N3();

    function yJ8(A) {
        let Q = Date.now();
        return new Date(A).getTime() - Q
    }
    class Xh1 {
        constructor(A, Q) {
            let {
                retryOptions: B,
                ...G
            } = A, {
                retry: Z,
                maxRetries: Y,
                maxTimeout: J,
                minTimeout: X,
                timeoutFactor: I,
                methods: W,
                errorCodes: K,
                retryAfter: V,
                statusCodes: H
            } = B ?? {};
            this.dispatch = Q.dispatch, this.handler = Q.handler, this.opts = {
                ...G,
                body: xJ8(A.body)
            }, this.abort = null, this.aborted = !1, this.retryOpts = {
                retry: Z ?? Xh1[PuQ],
                retryAfter: V ?? !0,
                maxTimeout: J ?? 30000,
                minTimeout: X ?? 500,
                timeoutFactor: I ?? 2,
                maxRetries: Y ?? 5,
                methods: W ?? ["GET", "HEAD", "OPTIONS", "PUT", "DELETE", "TRACE"],
                statusCodes: H ?? [500, 502, 503, 504, 429],
                errorCodes: K ?? ["ECONNRESET", "ECONNREFUSED", "ENOTFOUND", "ENETDOWN", "ENETUNREACH", "EHOSTDOWN", "EHOSTUNREACH", "EPIPE", "UND_ERR_SOCKET"]
            }, this.retryCount = 0, this.retryCountCheckpoint = 0, this.start = 0, this.end = null, this.etag = null, this.resume = null, this.handler.onConnect((D) => {
                if (this.aborted = !0, this.abort) this.abort(D);
                else this.reason = D
            })
        }
        onRequestSent() {
            if (this.handler.onRequestSent) this.handler.onRequestSent()
        }
        onUpgrade(A, Q, B) {
            if (this.handler.onUpgrade) this.handler.onUpgrade(A, Q, B)
        }
        onConnect(A) {
            if (this.aborted) A(this.reason);
            else this.abort = A
        }
        onBodySent(A) {
            if (this.handler.onBodySent) return this.handler.onBodySent(A)
        }
        static[PuQ](A, {
            state: Q,
            opts: B
        }, G) {
            let {
                statusCode: Z,
                code: Y,
                headers: J
            } = A, {
                method: X,
                retryOptions: I
            } = B, {
                maxRetries: W,
                minTimeout: K,
                maxTimeout: V,
                timeoutFactor: H,
                statusCodes: D,
                errorCodes: F,
                methods: E
            } = I, {
                counter: z
            } = Q;
            if (Y && Y !== "UND_ERR_REQ_RETRY" && !F.includes(Y)) {
                G(A);
                return
            }
            if (Array.isArray(E) && !E.includes(X)) {
                G(A);
                return
            }
            if (Z != null && Array.isArray(D) && !D.includes(Z)) {
                G(A);
                return
            }
            if (z > W) {
                G(A);
                return
            }
            let $ = J?.["retry-after"];
            if ($) $ = Number($), $ = Number.isNaN($) ? yJ8($) : $ * 1000;
            let L = $ > 0 ? Math.min($, V) : Math.min(K * H ** (z - 1), V);
            setTimeout(() => G(null), L)
        }
        onHeaders(A, Q, B, G) {
            let Z = SJ8(Q);
            if (this.retryCount += 1, A >= 300)
                if (this.retryOpts.statusCodes.includes(A) === !1) return this.handler.onHeaders(A, Q, B, G);
                else return this.abort(new gwA("Request failed", A, {
                    headers: Z,
                    data: {
                        count: this.retryCount
                    }
                })), !1;
            if (this.resume != null) {
                if (this.resume = null, A !== 206 && (this.start > 0 || A !== 200)) return this.abort(new gwA("server does not support the range header and the payload was partially consumed", A, {
                    headers: Z,
                    data: {
                        count: this.retryCount
                    }
                })), !1;
                let J = xuQ(Z["content-range"]);
                if (!J) return this.abort(new gwA("Content-Range mismatch", A, {
                    headers: Z,
                    data: {
                        count: this.retryCount
                    }
                })), !1;
                if (this.etag != null && this.etag !== Z.etag) return this.abort(new gwA("ETag mismatch", A, {
                    headers: Z,
                    data: {
                        count: this.retryCount
                    }
                })), !1;
                let {
                    start: X,
                    size: I,
                    end: W = I - 1
                } = J;
                return cGA(this.start === X, "content-range mismatch"), cGA(this.end == null || this.end === W, "content-range mismatch"), this.resume = B, !0
            }
            if (this.end == null) {
                if (A === 206) {
                    let J = xuQ(Z["content-range"]);
                    if (J == null) return this.handler.onHeaders(A, Q, B, G);
                    let {
                        start: X,
                        size: I,
                        end: W = I - 1
                    } = J;
                    cGA(X != null && Number.isFinite(X), "content-range mismatch"), cGA(W != null && Number.isFinite(W), "invalid content-length"), this.start = X, this.end = W
                }
                if (this.end == null) {
                    let J = Z["content-length"];
                    this.end = J != null ? Number(J) - 1 : null
                }
                if (cGA(Number.isFinite(this.start)), cGA(this.end == null || Number.isFinite(this.end), "invalid content-length"), this.resume = B, this.etag = Z.etag != null ? Z.etag : null, this.etag != null && this.etag.startsWith("W/")) this.etag = null;
                return this.handler.onHeaders(A, Q, B, G)
            }
            let Y = new gwA("Request failed", A, {
                headers: Z,
                data: {
                    count: this.retryCount
                }
            });
            return this.abort(Y), !1
        }
        onData(A) {
            return this.start += A.length, this.handler.onData(A)
        }
        onComplete(A) {
            return this.retryCount = 0, this.handler.onComplete(A)
        }
        onError(A) {
            if (this.aborted || SuQ(this.opts.body)) return this.handler.onError(A);
            if (this.retryCount - this.retryCountCheckpoint > 0) this.retryCount = this.retryCountCheckpoint + (this.retryCount - this.retryCountCheckpoint);
            else this.retryCount += 1;
            this.retryOpts.retry(A, {
                state: {
                    counter: this.retryCount
                },
                opts: {
                    retryOptions: this.retryOpts,
                    ...this.opts
                }
            }, Q.bind(this));

            function Q(B) {
                if (B != null || this.aborted || SuQ(this.opts.body)) return this.handler.onError(B);
                if (this.start !== 0) {
                    let G = {
                        range: `bytes=${this.start}-${this.end??""}`
                    };
                    if (this.etag != null) G["if-match"] = this.etag;
                    this.opts = {
                        ...this.opts,
                        headers: {
                            ...this.opts.headers,
                            ...G
                        }
                    }
                }
                try {
                    this.retryCountCheckpoint = this.retryCount, this.dispatch(this.opts, this)
                } catch (G) {
                    this.handler.onError(G)
                }
            }
        }
    }
    yuQ.exports = Xh1
});
