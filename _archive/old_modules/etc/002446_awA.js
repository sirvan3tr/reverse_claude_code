var awA = U((Q1G, adQ) => {
    var {
        Headers: cdQ,
        HeadersList: gdQ,
        fill: bI8,
        getHeadersGuard: fI8,
        setHeadersGuard: ldQ,
        setHeadersList: idQ
    } = A1A(), {
        extractBody: udQ,
        cloneBody: hI8,
        mixinBody: gI8,
        hasFinalizationRegistry: uI8,
        streamRegistry: mI8,
        bodyUnusable: dI8
    } = kGA(), gh1 = N3(), mdQ = LA("node:util"), {
        kEnumerableProperty: FN
    } = gh1, {
        isValidReasonPhrase: pI8,
        isCancelled: cI8,
        isAborted: lI8,
        isBlobLike: iI8,
        serializeJavascriptValueToJSONString: nI8,
        isErrorLike: aI8,
        isomorphicEncode: oI8,
        environmentSettingsObject: rI8
    } = KN(), {
        redirectStatusSet: sI8,
        nullBodyStatus: tI8
    } = FwA(), {
        kState: II,
        kHeaders: Bg
    } = fl(), {
        webidl: M8
    } = BF(), {
        FormData: eI8
    } = UwA(), {
        URLSerializer: ddQ
    } = vU(), {
        kConstruct: joA
    } = bJ(), uh1 = LA("node:assert"), {
        types: AW8
    } = LA("node:util"), QW8 = new TextEncoder("utf-8");
    class uE {
        static error() {
            return nwA(ToA(), "immutable")
        }
        static json(A, Q = {}) {
            if (M8.argumentLengthCheck(arguments, 1, "Response.json"), Q !== null) Q = M8.converters.ResponseInit(Q);
            let B = QW8.encode(nI8(A)),
                G = udQ(B),
                Z = nwA(eGA({}), "response");
            return pdQ(Z, Q, {
                body: G[0],
                type: "application/json"
            }), Z
        }
        static redirect(A, Q = 302) {
            M8.argumentLengthCheck(arguments, 1, "Response.redirect"), A = M8.converters.USVString(A), Q = M8.converters["unsigned short"](Q);
            let B;
            try {
                B = new URL(A, rI8.settingsObject.baseUrl)
            } catch (Y) {
                throw TypeError(`Failed to parse URL from ${A}`, {
                    cause: Y
                })
            }
            if (!sI8.has(Q)) throw RangeError(`Invalid status code ${Q}`);
            let G = nwA(eGA({}), "immutable");
            G[II].status = Q;
            let Z = oI8(ddQ(B));
            return G[II].headersList.append("location", Z, !0), G
        }
        constructor(A = null, Q = {}) {
            if (M8.util.markAsUncloneable(this), A === joA) return;
            if (A !== null) A = M8.converters.BodyInit(A);
            Q = M8.converters.ResponseInit(Q), this[II] = eGA({}), this[Bg] = new cdQ(joA), ldQ(this[Bg], "response"), idQ(this[Bg], this[II].headersList);
            let B = null;
            if (A != null) {
                let [G, Z] = udQ(A);
                B = {
                    body: G,
                    type: Z
                }
            }
            pdQ(this, Q, B)
        }
        get type() {
            return M8.brandCheck(this, uE), this[II].type
        }
        get url() {
            M8.brandCheck(this, uE);
            let A = this[II].urlList,
                Q = A[A.length - 1] ?? null;
            if (Q === null) return "";
            return ddQ(Q, !0)
        }
        get redirected() {
            return M8.brandCheck(this, uE), this[II].urlList.length > 1
        }
        get status() {
            return M8.brandCheck(this, uE), this[II].status
        }
        get ok() {
            return M8.brandCheck(this, uE), this[II].status >= 200 && this[II].status <= 299
        }
        get statusText() {
            return M8.brandCheck(this, uE), this[II].statusText
        }
        get headers() {
            return M8.brandCheck(this, uE), this[Bg]
        }
        get body() {
            return M8.brandCheck(this, uE), this[II].body ? this[II].body.stream : null
        }
        get bodyUsed() {
            return M8.brandCheck(this, uE), !!this[II].body && gh1.isDisturbed(this[II].body.stream)
        }
        clone() {
            if (M8.brandCheck(this, uE), dI8(this)) throw M8.errors.exception({
                header: "Response.clone",
                message: "Body has already been consumed."
            });
            let A = mh1(this[II]);
            return nwA(A, fI8(this[Bg]))
        } [mdQ.inspect.custom](A, Q) {
            if (Q.depth === null) Q.depth = 2;
            Q.colors ??= !0;
            let B = {
                status: this.status,
                statusText: this.statusText,
                headers: this.headers,
                body: this.body,
                bodyUsed: this.bodyUsed,
                ok: this.ok,
                redirected: this.redirected,
                type: this.type,
                url: this.url
            };
            return `Response ${mdQ.formatWithOptions(Q,B)}`
        }
    }
    gI8(uE);
    Object.defineProperties(uE.prototype, {
        type: FN,
        url: FN,
        status: FN,
        ok: FN,
        redirected: FN,
        statusText: FN,
        headers: FN,
        clone: FN,
        body: FN,
        bodyUsed: FN,
        [Symbol.toStringTag]: {
            value: "Response",
            configurable: !0
        }
    });
    Object.defineProperties(uE, {
        json: FN,
        redirect: FN,
        error: FN
    });

    function mh1(A) {
        if (A.internalResponse) return ndQ(mh1(A.internalResponse), A.type);
        let Q = eGA({
            ...A,
            body: null
        });
        if (A.body != null) Q.body = hI8(Q, A.body);
        return Q
    }

    function eGA(A) {
        return {
            aborted: !1,
            rangeRequested: !1,
            timingAllowPassed: !1,
            requestIncludesCredentials: !1,
            type: "default",
            status: 200,
            timingInfo: null,
            cacheState: "",
            statusText: "",
            ...A,
            headersList: A?.headersList ? new gdQ(A?.headersList) : new gdQ,
            urlList: A?.urlList ? [...A.urlList] : []
        }
    }

    function ToA(A) {
        let Q = aI8(A);
        return eGA({
            type: "error",
            status: 0,
            error: Q ? A : Error(A ? String(A) : A),
            aborted: A && A.name === "AbortError"
        })
    }

    function BW8(A) {
        return A.type === "error" && A.status === 0
    }

    function _oA(A, Q) {
        return Q = {
            internalResponse: A,
            ...Q
        }, new Proxy(A, {
            get(B, G) {
                return G in Q ? Q[G] : B[G]
            },
            set(B, G, Z) {
                return uh1(!(G in Q)), B[G] = Z, !0
            }
        })
    }

    function ndQ(A, Q) {
        if (Q === "basic") return _oA(A, {
            type: "basic",
            headersList: A.headersList
        });
        else if (Q === "cors") return _oA(A, {
            type: "cors",
            headersList: A.headersList
        });
        else if (Q === "opaque") return _oA(A, {
            type: "opaque",
            urlList: Object.freeze([]),
            status: 0,
            statusText: "",
            body: null
        });
        else if (Q === "opaqueredirect") return _oA(A, {
            type: "opaqueredirect",
            status: 0,
            statusText: "",
            headersList: [],
            body: null
        });
        else uh1(!1)
    }

    function GW8(A, Q = null) {
        return uh1(cI8(A)), lI8(A) ? ToA(Object.assign(new DOMException("The operation was aborted.", "AbortError"), {
            cause: Q
        })) : ToA(Object.assign(new DOMException("Request was cancelled."), {
            cause: Q
        }))
    }

    function pdQ(A, Q, B) {
        if (Q.status !== null && (Q.status < 200 || Q.status > 599)) throw RangeError('init["status"] must be in the range of 200 to 599, inclusive.');
        if ("statusText" in Q && Q.statusText != null) {
            if (!pI8(String(Q.statusText))) throw TypeError("Invalid statusText")
        }
        if ("status" in Q && Q.status != null) A[II].status = Q.status;
        if ("statusText" in Q && Q.statusText != null) A[II].statusText = Q.statusText;
        if ("headers" in Q && Q.headers != null) bI8(A[Bg], Q.headers);
        if (B) {
            if (tI8.includes(A.status)) throw M8.errors.exception({
                header: "Response constructor",
                message: `Invalid response status code ${A.status}`
            });
            if (A[II].body = B.body, B.type != null && !A[II].headersList.contains("content-type", !0)) A[II].headersList.append("content-type", B.type, !0)
        }
    }

    function nwA(A, Q) {
        let B = new uE(joA);
        if (B[II] = A, B[Bg] = new cdQ(joA), idQ(B[Bg], A.headersList), ldQ(B[Bg], Q), uI8 && A.body?.stream) mI8.register(B, new WeakRef(A.body.stream));
        return B
    }
    M8.converters.ReadableStream = M8.interfaceConverter(ReadableStream);
    M8.converters.FormData = M8.interfaceConverter(eI8);
    M8.converters.URLSearchParams = M8.interfaceConverter(URLSearchParams);
    M8.converters.XMLHttpRequestBodyInit = function(A, Q, B) {
        if (typeof A === "string") return M8.converters.USVString(A, Q, B);
        if (iI8(A)) return M8.converters.Blob(A, Q, B, {
            strict: !1
        });
        if (ArrayBuffer.isView(A) || AW8.isArrayBuffer(A)) return M8.converters.BufferSource(A, Q, B);
        if (gh1.isFormDataLike(A)) return M8.converters.FormData(A, Q, B, {
            strict: !1
        });
        if (A instanceof URLSearchParams) return M8.converters.URLSearchParams(A, Q, B);
        return M8.converters.DOMString(A, Q, B)
    };
    M8.converters.BodyInit = function(A, Q, B) {
        if (A instanceof ReadableStream) return M8.converters.ReadableStream(A, Q, B);
        if (A?.[Symbol.asyncIterator]) return A;
        return M8.converters.XMLHttpRequestBodyInit(A, Q, B)
    };
    M8.converters.ResponseInit = M8.dictionaryConverter([{
        key: "status",
        converter: M8.converters["unsigned short"],
        defaultValue: () => 200
    }, {
        key: "statusText",
        converter: M8.converters.ByteString,
        defaultValue: () => ""
    }, {
        key: "headers",
        converter: M8.converters.HeadersInit
    }]);
    adQ.exports = {
        isNetworkError: BW8,
        makeNetworkError: ToA,
        makeResponse: eGA,
        makeAppropriateNetworkError: GW8,
        filterResponse: ndQ,
        Response: uE,
        cloneResponse: mh1,
        fromInnerResponse: nwA
    }
});
