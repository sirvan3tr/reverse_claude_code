var KN = U((VAG, yhQ) => {
    var {
        Transform: G78
    } = LA("node:stream"), ChQ = LA("node:zlib"), {
        redirectStatusSet: Z78,
        referrerPolicySet: Y78,
        badPortsSet: J78
    } = FwA(), {
        getGlobalOrigin: $hQ
    } = Cf1(), {
        collectASequenceOfCodePoints: dAA,
        collectAnHTTPQuotedString: X78,
        removeChars: I78,
        parseMIMEType: W78
    } = vU(), {
        performance: K78
    } = LA("node:perf_hooks"), {
        isBlobLike: V78,
        ReadableStreamFrom: H78,
        isValidHTTPToken: UhQ,
        normalizedMethodRecordsBase: D78
    } = N3(), pAA = LA("node:assert"), {
        isUint8Array: F78
    } = LA("node:util/types"), {
        webidl: zwA
    } = BF(), whQ = [], maA;
    try {
        maA = LA("node:crypto");
        let A = ["sha256", "sha384", "sha512"];
        whQ = maA.getHashes().filter((Q) => A.includes(Q))
    } catch {}

    function qhQ(A) {
        let Q = A.urlList,
            B = Q.length;
        return B === 0 ? null : Q[B - 1].toString()
    }

    function E78(A, Q) {
        if (!Z78.has(A.status)) return null;
        let B = A.headersList.get("location", !0);
        if (B !== null && LhQ(B)) {
            if (!NhQ(B)) B = z78(B);
            B = new URL(B, qhQ(A))
        }
        if (B && !B.hash) B.hash = Q;
        return B
    }

    function NhQ(A) {
        for (let Q = 0; Q < A.length; ++Q) {
            let B = A.charCodeAt(Q);
            if (B > 126 || B < 32) return !1
        }
        return !0
    }

    function z78(A) {
        return Buffer.from(A, "binary").toString("utf8")
    }

    function $wA(A) {
        return A.urlList[A.urlList.length - 1]
    }

    function C78(A) {
        let Q = $wA(A);
        if (jhQ(Q) && J78.has(Q.port)) return "blocked";
        return "allowed"
    }

    function $78(A) {
        return A instanceof Error || (A?.constructor?.name === "Error" || A?.constructor?.name === "DOMException")
    }

    function U78(A) {
        for (let Q = 0; Q < A.length; ++Q) {
            let B = A.charCodeAt(Q);
            if (!(B === 9 || B >= 32 && B <= 126 || B >= 128 && B <= 255)) return !1
        }
        return !0
    }
    var w78 = UhQ;

    function LhQ(A) {
        return (A[0] === "\t" || A[0] === " " || A[A.length - 1] === "\t" || A[A.length - 1] === " " || A.includes(`
`) || A.includes("\r") || A.includes("\x00")) === !1
    }

    function q78(A, Q) {
        let {
            headersList: B
        } = Q, G = (B.get("referrer-policy", !0) ?? "").split(","), Z = "";
        if (G.length > 0)
            for (let Y = G.length; Y !== 0; Y--) {
                let J = G[Y - 1].trim();
                if (Y78.has(J)) {
                    Z = J;
                    break
                }
            }
        if (Z !== "") A.referrerPolicy = Z
    }

    function N78() {
        return "allowed"
    }

    function L78() {
        return "success"
    }

    function O78() {
        return "success"
    }

    function M78(A) {
        let Q = null;
        Q = A.mode, A.headersList.set("sec-fetch-mode", Q, !0)
    }

    function R78(A) {
        let Q = A.origin;
        if (Q === "client" || Q === void 0) return;
        if (A.responseTainting === "cors" || A.mode === "websocket") A.headersList.append("origin", Q, !0);
        else if (A.method !== "GET" && A.method !== "HEAD") {
            switch (A.referrerPolicy) {
                case "no-referrer":
                    Q = null;
                    break;
                case "no-referrer-when-downgrade":
                case "strict-origin":
                case "strict-origin-when-cross-origin":
                    if (A.origin && qf1(A.origin) && !qf1($wA(A))) Q = null;
                    break;
                case "same-origin":
                    if (!daA(A, $wA(A))) Q = null;
                    break;
                default:
            }
            A.headersList.append("origin", Q, !0)
        }
    }

    function PGA(A, Q) {
        return A
    }

    function _78(A, Q, B) {
        if (!A?.startTime || A.startTime < Q) return {
            domainLookupStartTime: Q,
            domainLookupEndTime: Q,
            connectionStartTime: Q,
            connectionEndTime: Q,
            secureConnectionStartTime: Q,
            ALPNNegotiatedProtocol: A?.ALPNNegotiatedProtocol
        };
        return {
            domainLookupStartTime: PGA(A.domainLookupStartTime, B),
            domainLookupEndTime: PGA(A.domainLookupEndTime, B),
            connectionStartTime: PGA(A.connectionStartTime, B),
            connectionEndTime: PGA(A.connectionEndTime, B),
            secureConnectionStartTime: PGA(A.secureConnectionStartTime, B),
            ALPNNegotiatedProtocol: A.ALPNNegotiatedProtocol
        }
    }

    function j78(A) {
        return PGA(K78.now(), A)
    }

    function T78(A) {
        return {
            startTime: A.startTime ?? 0,
            redirectStartTime: 0,
            redirectEndTime: 0,
            postRedirectStartTime: A.startTime ?? 0,
            finalServiceWorkerStartTime: 0,
            finalNetworkResponseStartTime: 0,
            finalNetworkRequestStartTime: 0,
            endTime: 0,
            encodedBodySize: 0,
            decodedBodySize: 0,
            finalConnectionTimingInfo: null
        }
    }

    function OhQ() {
        return {
            referrerPolicy: "strict-origin-when-cross-origin"
        }
    }

    function P78(A) {
        return {
            referrerPolicy: A.referrerPolicy
        }
    }

    function S78(A) {
        let Q = A.referrerPolicy;
        pAA(Q);
        let B = null;
        if (A.referrer === "client") {
            let X = $hQ();
            if (!X || X.origin === "null") return "no-referrer";
            B = new URL(X)
        } else if (A.referrer instanceof URL) B = A.referrer;
        let G = wf1(B),
            Z = wf1(B, !0);
        if (G.toString().length > 4096) G = Z;
        let Y = daA(A, G),
            J = CwA(G) && !CwA(A.url);
        switch (Q) {
            case "origin":
                return Z != null ? Z : wf1(B, !0);
            case "unsafe-url":
                return G;
            case "same-origin":
                return Y ? Z : "no-referrer";
            case "origin-when-cross-origin":
                return Y ? G : Z;
            case "strict-origin-when-cross-origin": {
                let X = $wA(A);
                if (daA(G, X)) return G;
                if (CwA(G) && !CwA(X)) return "no-referrer";
                return Z
            }
            case "strict-origin":
            case "no-referrer-when-downgrade":
            default:
                return J ? "no-referrer" : Z
        }
    }

    function wf1(A, Q) {
        if (pAA(A instanceof URL), A = new URL(A), A.protocol === "file:" || A.protocol === "about:" || A.protocol === "blank:") return "no-referrer";
        if (A.username = "", A.password = "", A.hash = "", Q) A.pathname = "", A.search = "";
        return A
    }

    function CwA(A) {
        if (!(A instanceof URL)) return !1;
        if (A.href === "about:blank" || A.href === "about:srcdoc") return !0;
        if (A.protocol === "data:") return !0;
        if (A.protocol === "file:") return !0;
        return Q(A.origin);

        function Q(B) {
            if (B == null || B === "null") return !1;
            let G = new URL(B);
            if (G.protocol === "https:" || G.protocol === "wss:") return !0;
            if (/^127(?:\.[0-9]+){0,2}\.[0-9]+$|^\[(?:0*:)*?:?0*1\]$/.test(G.hostname) || (G.hostname === "localhost" || G.hostname.includes("localhost.")) || G.hostname.endsWith(".localhost")) return !0;
            return !1
        }
    }

    function x78(A, Q) {
        if (maA === void 0) return !0;
        let B = MhQ(Q);
        if (B === "no metadata") return !0;
        if (B.length === 0) return !0;
        let G = v78(B),
            Z = k78(B, G);
        for (let Y of Z) {
            let {
                algo: J,
                hash: X
            } = Y, I = maA.createHash(J).update(A).digest("base64");
            if (I[I.length - 1] === "=")
                if (I[I.length - 2] === "=") I = I.slice(0, -2);
                else I = I.slice(0, -1);
            if (b78(I, X)) return !0
        }
        return !1
    }
    var y78 = /(?<algo>sha256|sha384|sha512)-((?<hash>[A-Za-z0-9+/]+|[A-Za-z0-9_-]+)={0,2}(?:\s|$)( +[!-~]*)?)?/i;

    function MhQ(A) {
        let Q = [],
            B = !0;
        for (let G of A.split(" ")) {
            B = !1;
            let Z = y78.exec(G);
            if (Z === null || Z.groups === void 0 || Z.groups.algo === void 0) continue;
            let Y = Z.groups.algo.toLowerCase();
            if (whQ.includes(Y)) Q.push(Z.groups)
        }
        if (B === !0) return "no metadata";
        return Q
    }

    function v78(A) {
        let Q = A[0].algo;
        if (Q[3] === "5") return Q;
        for (let B = 1; B < A.length; ++B) {
            let G = A[B];
            if (G.algo[3] === "5") {
                Q = "sha512";
                break
            } else if (Q[3] === "3") continue;
            else if (G.algo[3] === "3") Q = "sha384"
        }
        return Q
    }

    function k78(A, Q) {
        if (A.length === 1) return A;
        let B = 0;
        for (let G = 0; G < A.length; ++G)
            if (A[G].algo === Q) A[B++] = A[G];
        return A.length = B, A
    }

    function b78(A, Q) {
        if (A.length !== Q.length) return !1;
        for (let B = 0; B < A.length; ++B)
            if (A[B] !== Q[B]) {
                if (A[B] === "+" && Q[B] === "-" || A[B] === "/" && Q[B] === "_") continue;
                return !1
            } return !0
    }

    function f78(A) {}

    function daA(A, Q) {
        if (A.origin === Q.origin && A.origin === "null") return !0;
        if (A.protocol === Q.protocol && A.hostname === Q.hostname && A.port === Q.port) return !0;
        return !1
    }

    function h78() {
        let A, Q;
        return {
            promise: new Promise((G, Z) => {
                A = G, Q = Z
            }),
            resolve: A,
            reject: Q
        }
    }

    function g78(A) {
        return A.controller.state === "aborted"
    }

    function u78(A) {
        return A.controller.state === "aborted" || A.controller.state === "terminated"
    }

    function m78(A) {
        return D78[A.toLowerCase()] ?? A
    }

    function d78(A) {
        let Q = JSON.stringify(A);
        if (Q === void 0) throw TypeError("Value is not JSON serializable");
        return pAA(typeof Q === "string"), Q
    }
    var p78 = Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]()));

    function RhQ(A, Q, B = 0, G = 1) {
        class Z {
            #A;
            #Q;
            #B;
            constructor(Y, J) {
                this.#A = Y, this.#Q = J, this.#B = 0
            }
            next() {
                if (typeof this !== "object" || this === null || !(#A in this)) throw TypeError(`'next' called on an object that does not implement interface ${A} Iterator.`);
                let Y = this.#B,
                    J = this.#A[Q],
                    X = J.length;
                if (Y >= X) return {
                    value: void 0,
                    done: !0
                };
                let {
                    [B]: I, [G]: W
                } = J[Y];
                this.#B = Y + 1;
                let K;
                switch (this.#Q) {
                    case "key":
                        K = I;
                        break;
                    case "value":
                        K = W;
                        break;
                    case "key+value":
                        K = [I, W];
                        break
                }
                return {
                    value: K,
                    done: !1
                }
            }
        }
        return delete Z.prototype.constructor, Object.setPrototypeOf(Z.prototype, p78), Object.defineProperties(Z.prototype, {
                [Symbol.toStringTag]: {
                    writable: !1,
                    enumerable: !1,
                    configurable: !0,
                    value: `${A} Iterator`
                },
                next: {
                    writable: !0,
                    enumerable: !0,
                    configurable: !0
                }
            }),
            function(Y, J) {
                return new Z(Y, J)
            }
    }

    function c78(A, Q, B, G = 0, Z = 1) {
        let Y = RhQ(A, B, G, Z),
            J = {
                keys: {
                    writable: !0,
                    enumerable: !0,
                    configurable: !0,
                    value: function() {
                        return zwA.brandCheck(this, Q), Y(this, "key")
                    }
                },
                values: {
                    writable: !0,
                    enumerable: !0,
                    configurable: !0,
                    value: function() {
                        return zwA.brandCheck(this, Q), Y(this, "value")
                    }
                },
                entries: {
                    writable: !0,
                    enumerable: !0,
                    configurable: !0,
                    value: function() {
                        return zwA.brandCheck(this, Q), Y(this, "key+value")
                    }
                },
                forEach: {
                    writable: !0,
                    enumerable: !0,
                    configurable: !0,
                    value: function(I, W = globalThis) {
                        if (zwA.brandCheck(this, Q), zwA.argumentLengthCheck(arguments, 1, `${A}.forEach`), typeof I !== "function") throw TypeError(`Failed to execute 'forEach' on '${A}': parameter 1 is not of type 'Function'.`);
                        for (let {
                                0: K,
                                1: V
                            }
                            of Y(this, "key+value")) I.call(W, V, K, this)
                    }
                }
            };
        return Object.defineProperties(Q.prototype, {
            ...J,
            [Symbol.iterator]: {
                writable: !0,
                enumerable: !1,
                configurable: !0,
                value: J.entries.value
            }
        })
    }
    async function l78(A, Q, B) {
        let G = Q,
            Z = B,
            Y;
        try {
            Y = A.stream.getReader()
        } catch (J) {
            Z(J);
            return
        }
        try {
            G(await _hQ(Y))
        } catch (J) {
            Z(J)
        }
    }

    function i78(A) {
        return A instanceof ReadableStream || A[Symbol.toStringTag] === "ReadableStream" && typeof A.tee === "function"
    }

    function n78(A) {
        try {
            A.close(), A.byobRequest?.respond(0)
        } catch (Q) {
            if (!Q.message.includes("Controller is already closed") && !Q.message.includes("ReadableStream is already closed")) throw Q
        }
    }
    var a78 = /[^\x00-\xFF]/;

    function uaA(A) {
        return pAA(!a78.test(A)), A
    }
    async function _hQ(A) {
        let Q = [],
            B = 0;
        while (!0) {
            let {
                done: G,
                value: Z
            } = await A.read();
            if (G) return Buffer.concat(Q, B);
            if (!F78(Z)) throw TypeError("Received non-Uint8Array chunk");
            Q.push(Z), B += Z.length
        }
    }

    function o78(A) {
        pAA("protocol" in A);
        let Q = A.protocol;
        return Q === "about:" || Q === "blob:" || Q === "data:"
    }

    function qf1(A) {
        return typeof A === "string" && A[5] === ":" && A[0] === "h" && A[1] === "t" && A[2] === "t" && A[3] === "p" && A[4] === "s" || A.protocol === "https:"
    }

    function jhQ(A) {
        pAA("protocol" in A);
        let Q = A.protocol;
        return Q === "http:" || Q === "https:"
    }

    function r78(A, Q) {
        let B = A;
        if (!B.startsWith("bytes")) return "failure";
        let G = {
            position: 5
        };
        if (Q) dAA((I) => I === "\t" || I === " ", B, G);
        if (B.charCodeAt(G.position) !== 61) return "failure";
        if (G.position++, Q) dAA((I) => I === "\t" || I === " ", B, G);
        let Z = dAA((I) => {
                let W = I.charCodeAt(0);
                return W >= 48 && W <= 57
            }, B, G),
            Y = Z.length ? Number(Z) : null;
        if (Q) dAA((I) => I === "\t" || I === " ", B, G);
        if (B.charCodeAt(G.position) !== 45) return "failure";
        if (G.position++, Q) dAA((I) => I === "\t" || I === " ", B, G);
        let J = dAA((I) => {
                let W = I.charCodeAt(0);
                return W >= 48 && W <= 57
            }, B, G),
            X = J.length ? Number(J) : null;
        if (G.position < B.length) return "failure";
        if (X === null && Y === null) return "failure";
        if (Y > X) return "failure";
        return {
            rangeStartValue: Y,
            rangeEndValue: X
        }
    }

    function s78(A, Q, B) {
        let G = "bytes ";
        return G += uaA(`${A}`), G += "-", G += uaA(`${Q}`), G += "/", G += uaA(`${B}`), G
    }
    class ThQ extends G78 {
        #A;
        constructor(A) {
            super();
            this.#A = A
        }
        _transform(A, Q, B) {
            if (!this._inflateStream) {
                if (A.length === 0) {
                    B();
                    return
                }
                this._inflateStream = (A[0] & 15) === 8 ? ChQ.createInflate(this.#A) : ChQ.createInflateRaw(this.#A), this._inflateStream.on("data", this.push.bind(this)), this._inflateStream.on("end", () => this.push(null)), this._inflateStream.on("error", (G) => this.destroy(G))
            }
            this._inflateStream.write(A, Q, B)
        }
        _final(A) {
            if (this._inflateStream) this._inflateStream.end(), this._inflateStream = null;
            A()
        }
    }

    function t78(A) {
        return new ThQ(A)
    }

    function e78(A) {
        let Q = null,
            B = null,
            G = null,
            Z = PhQ("content-type", A);
        if (Z === null) return "failure";
        for (let Y of Z) {
            let J = W78(Y);
            if (J === "failure" || J.essence === "*/*") continue;
            if (G = J, G.essence !== B) {
                if (Q = null, G.parameters.has("charset")) Q = G.parameters.get("charset");
                B = G.essence
            } else if (!G.parameters.has("charset") && Q !== null) G.parameters.set("charset", Q)
        }
        if (G == null) return "failure";
        return G
    }

    function AG8(A) {
        let Q = A,
            B = {
                position: 0
            },
            G = [],
            Z = "";
        while (B.position < Q.length) {
            if (Z += dAA((Y) => Y !== '"' && Y !== ",", Q, B), B.position < Q.length)
                if (Q.charCodeAt(B.position) === 34) {
                    if (Z += X78(Q, B), B.position < Q.length) continue
                } else pAA(Q.charCodeAt(B.position) === 44), B.position++;
            Z = I78(Z, !0, !0, (Y) => Y === 9 || Y === 32), G.push(Z), Z = ""
        }
        return G
    }

    function PhQ(A, Q) {
        let B = Q.get(A, !0);
        if (B === null) return null;
        return AG8(B)
    }
    var QG8 = new TextDecoder;

    function BG8(A) {
        if (A.length === 0) return "";
        if (A[0] === 239 && A[1] === 187 && A[2] === 191) A = A.subarray(3);
        return QG8.decode(A)
    }
    class ShQ {
        get baseUrl() {
            return $hQ()
        }
        get origin() {
            return this.baseUrl?.origin
        }
        policyContainer = OhQ()
    }
    class xhQ {
        settingsObject = new ShQ
    }
    var GG8 = new xhQ;
    yhQ.exports = {
        isAborted: g78,
        isCancelled: u78,
        isValidEncodedURL: NhQ,
        createDeferredPromise: h78,
        ReadableStreamFrom: H78,
        tryUpgradeRequestToAPotentiallyTrustworthyURL: f78,
        clampAndCoarsenConnectionTimingInfo: _78,
        coarsenedSharedCurrentTime: j78,
        determineRequestsReferrer: S78,
        makePolicyContainer: OhQ,
        clonePolicyContainer: P78,
        appendFetchMetadata: M78,
        appendRequestOriginHeader: R78,
        TAOCheck: O78,
        corsCheck: L78,
        crossOriginResourcePolicyCheck: N78,
        createOpaqueTimingInfo: T78,
        setRequestReferrerPolicyOnRedirect: q78,
        isValidHTTPToken: UhQ,
        requestBadPort: C78,
        requestCurrentURL: $wA,
        responseURL: qhQ,
        responseLocationURL: E78,
        isBlobLike: V78,
        isURLPotentiallyTrustworthy: CwA,
        isValidReasonPhrase: U78,
        sameOrigin: daA,
        normalizeMethod: m78,
        serializeJavascriptValueToJSONString: d78,
        iteratorMixin: c78,
        createIterator: RhQ,
        isValidHeaderName: w78,
        isValidHeaderValue: LhQ,
        isErrorLike: $78,
        fullyReadBody: l78,
        bytesMatch: x78,
        isReadableStreamLike: i78,
        readableStreamClose: n78,
        isomorphicEncode: uaA,
        urlIsLocal: o78,
        urlHasHttpsScheme: qf1,
        urlIsHttpHttpsScheme: jhQ,
        readAllBytes: _hQ,
        simpleRangeHeaderValue: r78,
        buildContentRange: s78,
        parseMetadata: MhQ,
        createInflate: t78,
        extractMimeType: e78,
        getDecodeSplit: PhQ,
        utf8DecodeBytes: BG8,
        environmentSettingsObject: GG8
    }
});
