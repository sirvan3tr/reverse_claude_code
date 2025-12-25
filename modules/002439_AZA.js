var AZA = U((G1G, EpQ) => {
    var {
        extractBody: ZW8,
        mixinBody: YW8,
        cloneBody: JW8,
        bodyUnusable: QpQ
    } = kGA(), {
        Headers: KpQ,
        fill: XW8,
        HeadersList: yoA,
        setHeadersGuard: ph1,
        getHeadersGuard: IW8,
        setHeadersList: VpQ,
        getHeadersList: BpQ
    } = A1A(), {
        FinalizationRegistry: WW8
    } = ApQ()(), SoA = N3(), GpQ = LA("node:util"), {
        isValidHTTPToken: KW8,
        sameOrigin: ZpQ,
        environmentSettingsObject: PoA
    } = KN(), {
        forbiddenMethodsSet: VW8,
        corsSafeListedMethodsSet: HW8,
        referrerPolicy: DW8,
        requestRedirect: FW8,
        requestMode: EW8,
        requestCredentials: zW8,
        requestCache: CW8,
        requestDuplex: $W8
    } = FwA(), {
        kEnumerableProperty: CK,
        normalizedMethodRecordsBase: UW8,
        normalizedMethodRecords: wW8
    } = SoA, {
        kHeaders: EN,
        kSignal: xoA,
        kState: nY,
        kDispatcher: dh1
    } = fl(), {
        webidl: v4
    } = BF(), {
        URLSerializer: qW8
    } = vU(), {
        kConstruct: voA
    } = bJ(), NW8 = LA("node:assert"), {
        getMaxListeners: YpQ,
        setMaxListeners: JpQ,
        getEventListeners: LW8,
        defaultMaxListeners: XpQ
    } = LA("node:events"), OW8 = Symbol("abortController"), HpQ = new WW8(({
        signal: A,
        abort: Q
    }) => {
        A.removeEventListener("abort", Q)
    }), koA = new WeakMap;

    function IpQ(A) {
        return Q;

        function Q() {
            let B = A.deref();
            if (B !== void 0) {
                HpQ.unregister(Q), this.removeEventListener("abort", Q), B.abort(this.reason);
                let G = koA.get(B.signal);
                if (G !== void 0) {
                    if (G.size !== 0) {
                        for (let Z of G) {
                            let Y = Z.deref();
                            if (Y !== void 0) Y.abort(this.reason)
                        }
                        G.clear()
                    }
                    koA.delete(B.signal)
                }
            }
        }
    }
    var WpQ = !1;
    class fZ {
        constructor(A, Q = {}) {
            if (v4.util.markAsUncloneable(this), A === voA) return;
            let B = "Request constructor";
            v4.argumentLengthCheck(arguments, 1, B), A = v4.converters.RequestInfo(A, B, "input"), Q = v4.converters.RequestInit(Q, B, "init");
            let G = null,
                Z = null,
                Y = PoA.settingsObject.baseUrl,
                J = null;
            if (typeof A === "string") {
                this[dh1] = Q.dispatcher;
                let z;
                try {
                    z = new URL(A, Y)
                } catch ($) {
                    throw TypeError("Failed to parse URL from " + A, {
                        cause: $
                    })
                }
                if (z.username || z.password) throw TypeError("Request cannot be constructed from a URL that includes credentials: " + A);
                G = boA({
                    urlList: [z]
                }), Z = "cors"
            } else this[dh1] = Q.dispatcher || A[dh1], NW8(A instanceof fZ), G = A[nY], J = A[xoA];
            let X = PoA.settingsObject.origin,
                I = "client";
            if (G.window?.constructor?.name === "EnvironmentSettingsObject" && ZpQ(G.window, X)) I = G.window;
            if (Q.window != null) throw TypeError(`'window' option '${I}' must be null`);
            if ("window" in Q) I = "no-window";
            G = boA({
                method: G.method,
                headersList: G.headersList,
                unsafeRequest: G.unsafeRequest,
                client: PoA.settingsObject,
                window: I,
                priority: G.priority,
                origin: G.origin,
                referrer: G.referrer,
                referrerPolicy: G.referrerPolicy,
                mode: G.mode,
                credentials: G.credentials,
                cache: G.cache,
                redirect: G.redirect,
                integrity: G.integrity,
                keepalive: G.keepalive,
                reloadNavigation: G.reloadNavigation,
                historyNavigation: G.historyNavigation,
                urlList: [...G.urlList]
            });
            let W = Object.keys(Q).length !== 0;
            if (W) {
                if (G.mode === "navigate") G.mode = "same-origin";
                G.reloadNavigation = !1, G.historyNavigation = !1, G.origin = "client", G.referrer = "client", G.referrerPolicy = "", G.url = G.urlList[G.urlList.length - 1], G.urlList = [G.url]
            }
            if (Q.referrer !== void 0) {
                let z = Q.referrer;
                if (z === "") G.referrer = "no-referrer";
                else {
                    let $;
                    try {
                        $ = new URL(z, Y)
                    } catch (L) {
                        throw TypeError(`Referrer "${z}" is not a valid URL.`, {
                            cause: L
                        })
                    }
                    if ($.protocol === "about:" && $.hostname === "client" || X && !ZpQ($, PoA.settingsObject.baseUrl)) G.referrer = "client";
                    else G.referrer = $
                }
            }
            if (Q.referrerPolicy !== void 0) G.referrerPolicy = Q.referrerPolicy;
            let K;
            if (Q.mode !== void 0) K = Q.mode;
            else K = Z;
            if (K === "navigate") throw v4.errors.exception({
                header: "Request constructor",
                message: "invalid request mode navigate."
            });
            if (K != null) G.mode = K;
            if (Q.credentials !== void 0) G.credentials = Q.credentials;
            if (Q.cache !== void 0) G.cache = Q.cache;
            if (G.cache === "only-if-cached" && G.mode !== "same-origin") throw TypeError("'only-if-cached' can be set only with 'same-origin' mode");
            if (Q.redirect !== void 0) G.redirect = Q.redirect;
            if (Q.integrity != null) G.integrity = String(Q.integrity);
            if (Q.keepalive !== void 0) G.keepalive = Boolean(Q.keepalive);
            if (Q.method !== void 0) {
                let z = Q.method,
                    $ = wW8[z];
                if ($ !== void 0) G.method = $;
                else {
                    if (!KW8(z)) throw TypeError(`'${z}' is not a valid HTTP method.`);
                    let L = z.toUpperCase();
                    if (VW8.has(L)) throw TypeError(`'${z}' HTTP method is unsupported.`);
                    z = UW8[L] ?? z, G.method = z
                }
                if (!WpQ && G.method === "patch") process.emitWarning("Using `patch` is highly likely to result in a `405 Method Not Allowed`. `PATCH` is much more likely to succeed.", {
                    code: "UNDICI-FETCH-patch"
                }), WpQ = !0
            }
            if (Q.signal !== void 0) J = Q.signal;
            this[nY] = G;
            let V = new AbortController;
            if (this[xoA] = V.signal, J != null) {
                if (!J || typeof J.aborted !== "boolean" || typeof J.addEventListener !== "function") throw TypeError("Failed to construct 'Request': member signal is not of type AbortSignal.");
                if (J.aborted) V.abort(J.reason);
                else {
                    this[OW8] = V;
                    let z = new WeakRef(V),
                        $ = IpQ(z);
                    try {
                        if (typeof YpQ === "function" && YpQ(J) === XpQ) JpQ(1500, J);
                        else if (LW8(J, "abort").length >= XpQ) JpQ(1500, J)
                    } catch {}
                    SoA.addAbortListener(J, $), HpQ.register(V, {
                        signal: J,
                        abort: $
                    }, $)
                }
            }
            if (this[EN] = new KpQ(voA), VpQ(this[EN], G.headersList), ph1(this[EN], "request"), K === "no-cors") {
                if (!HW8.has(G.method)) throw TypeError(`'${G.method} is unsupported in no-cors mode.`);
                ph1(this[EN], "request-no-cors")
            }
            if (W) {
                let z = BpQ(this[EN]),
                    $ = Q.headers !== void 0 ? Q.headers : new yoA(z);
                if (z.clear(), $ instanceof yoA) {
                    for (let {
                            name: L,
                            value: N
                        }
                        of $.rawValues()) z.append(L, N, !1);
                    z.cookies = $.cookies
                } else XW8(this[EN], $)
            }
            let H = A instanceof fZ ? A[nY].body : null;
            if ((Q.body != null || H != null) && (G.method === "GET" || G.method === "HEAD")) throw TypeError("Request with GET/HEAD method cannot have body.");
            let D = null;
            if (Q.body != null) {
                let [z, $] = ZW8(Q.body, G.keepalive);
                if (D = z, $ && !BpQ(this[EN]).contains("content-type", !0)) this[EN].append("content-type", $)
            }
            let F = D ?? H;
            if (F != null && F.source == null) {
                if (D != null && Q.duplex == null) throw TypeError("RequestInit: duplex option is required when sending a body.");
                if (G.mode !== "same-origin" && G.mode !== "cors") throw TypeError('If request is made from ReadableStream, mode should be "same-origin" or "cors"');
                G.useCORSPreflightFlag = !0
            }
            let E = F;
            if (D == null && H != null) {
                if (QpQ(A)) throw TypeError("Cannot construct a Request with a Request object that has already been used.");
                let z = new TransformStream;
                H.stream.pipeThrough(z), E = {
                    source: H.source,
                    length: H.length,
                    stream: z.readable
                }
            }
            this[nY].body = E
        }
        get method() {
            return v4.brandCheck(this, fZ), this[nY].method
        }
        get url() {
            return v4.brandCheck(this, fZ), qW8(this[nY].url)
        }
        get headers() {
            return v4.brandCheck(this, fZ), this[EN]
        }
        get destination() {
            return v4.brandCheck(this, fZ), this[nY].destination
        }
        get referrer() {
            if (v4.brandCheck(this, fZ), this[nY].referrer === "no-referrer") return "";
            if (this[nY].referrer === "client") return "about:client";
            return this[nY].referrer.toString()
        }
        get referrerPolicy() {
            return v4.brandCheck(this, fZ), this[nY].referrerPolicy
        }
        get mode() {
            return v4.brandCheck(this, fZ), this[nY].mode
        }
        get credentials() {
            return this[nY].credentials
        }
        get cache() {
            return v4.brandCheck(this, fZ), this[nY].cache
        }
        get redirect() {
            return v4.brandCheck(this, fZ), this[nY].redirect
        }
        get integrity() {
            return v4.brandCheck(this, fZ), this[nY].integrity
        }
        get keepalive() {
            return v4.brandCheck(this, fZ), this[nY].keepalive
        }
        get isReloadNavigation() {
            return v4.brandCheck(this, fZ), this[nY].reloadNavigation
        }
        get isHistoryNavigation() {
            return v4.brandCheck(this, fZ), this[nY].historyNavigation
        }
        get signal() {
            return v4.brandCheck(this, fZ), this[xoA]
        }
        get body() {
            return v4.brandCheck(this, fZ), this[nY].body ? this[nY].body.stream : null
        }
        get bodyUsed() {
            return v4.brandCheck(this, fZ), !!this[nY].body && SoA.isDisturbed(this[nY].body.stream)
        }
        get duplex() {
            return v4.brandCheck(this, fZ), "half"
        }
        clone() {
            if (v4.brandCheck(this, fZ), QpQ(this)) throw TypeError("unusable");
            let A = DpQ(this[nY]),
                Q = new AbortController;
            if (this.signal.aborted) Q.abort(this.signal.reason);
            else {
                let B = koA.get(this.signal);
                if (B === void 0) B = new Set, koA.set(this.signal, B);
                let G = new WeakRef(Q);
                B.add(G), SoA.addAbortListener(Q.signal, IpQ(G))
            }
            return FpQ(A, Q.signal, IW8(this[EN]))
        } [GpQ.inspect.custom](A, Q) {
            if (Q.depth === null) Q.depth = 2;
            Q.colors ??= !0;
            let B = {
                method: this.method,
                url: this.url,
                headers: this.headers,
                destination: this.destination,
                referrer: this.referrer,
                referrerPolicy: this.referrerPolicy,
                mode: this.mode,
                credentials: this.credentials,
                cache: this.cache,
                redirect: this.redirect,
                integrity: this.integrity,
                keepalive: this.keepalive,
                isReloadNavigation: this.isReloadNavigation,
                isHistoryNavigation: this.isHistoryNavigation,
                signal: this.signal
            };
            return `Request ${GpQ.formatWithOptions(Q,B)}`
        }
    }
    YW8(fZ);

    function boA(A) {
        return {
            method: A.method ?? "GET",
            localURLsOnly: A.localURLsOnly ?? !1,
            unsafeRequest: A.unsafeRequest ?? !1,
            body: A.body ?? null,
            client: A.client ?? null,
            reservedClient: A.reservedClient ?? null,
            replacesClientId: A.replacesClientId ?? "",
            window: A.window ?? "client",
            keepalive: A.keepalive ?? !1,
            serviceWorkers: A.serviceWorkers ?? "all",
            initiator: A.initiator ?? "",
            destination: A.destination ?? "",
            priority: A.priority ?? null,
            origin: A.origin ?? "client",
            policyContainer: A.policyContainer ?? "client",
            referrer: A.referrer ?? "client",
            referrerPolicy: A.referrerPolicy ?? "",
            mode: A.mode ?? "no-cors",
            useCORSPreflightFlag: A.useCORSPreflightFlag ?? !1,
            credentials: A.credentials ?? "same-origin",
            useCredentials: A.useCredentials ?? !1,
            cache: A.cache ?? "default",
            redirect: A.redirect ?? "follow",
            integrity: A.integrity ?? "",
            cryptoGraphicsNonceMetadata: A.cryptoGraphicsNonceMetadata ?? "",
            parserMetadata: A.parserMetadata ?? "",
            reloadNavigation: A.reloadNavigation ?? !1,
            historyNavigation: A.historyNavigation ?? !1,
            userActivation: A.userActivation ?? !1,
            taintedOrigin: A.taintedOrigin ?? !1,
            redirectCount: A.redirectCount ?? 0,
            responseTainting: A.responseTainting ?? "basic",
            preventNoCacheCacheControlHeaderModification: A.preventNoCacheCacheControlHeaderModification ?? !1,
            done: A.done ?? !1,
            timingAllowFailed: A.timingAllowFailed ?? !1,
            urlList: A.urlList,
            url: A.urlList[0],
            headersList: A.headersList ? new yoA(A.headersList) : new yoA
        }
    }

    function DpQ(A) {
        let Q = boA({
            ...A,
            body: null
        });
        if (A.body != null) Q.body = JW8(Q, A.body);
        return Q
    }

    function FpQ(A, Q, B) {
        let G = new fZ(voA);
        return G[nY] = A, G[xoA] = Q, G[EN] = new KpQ(voA), VpQ(G[EN], A.headersList), ph1(G[EN], B), G
    }
    Object.defineProperties(fZ.prototype, {
        method: CK,
        url: CK,
        headers: CK,
        redirect: CK,
        clone: CK,
        signal: CK,
        duplex: CK,
        destination: CK,
        body: CK,
        bodyUsed: CK,
        isHistoryNavigation: CK,
        isReloadNavigation: CK,
        keepalive: CK,
        integrity: CK,
        cache: CK,
        credentials: CK,
        attribute: CK,
        referrerPolicy: CK,
        referrer: CK,
        mode: CK,
        [Symbol.toStringTag]: {
            value: "Request",
            configurable: !0
        }
    });
    v4.converters.Request = v4.interfaceConverter(fZ);
    v4.converters.RequestInfo = function(A, Q, B) {
        if (typeof A === "string") return v4.converters.USVString(A, Q, B);
        if (A instanceof fZ) return v4.converters.Request(A, Q, B);
        return v4.converters.USVString(A, Q, B)
    };
    v4.converters.AbortSignal = v4.interfaceConverter(AbortSignal);
    v4.converters.RequestInit = v4.dictionaryConverter([{
        key: "method",
        converter: v4.converters.ByteString
    }, {
        key: "headers",
        converter: v4.converters.HeadersInit
    }, {
        key: "body",
        converter: v4.nullableConverter(v4.converters.BodyInit)
    }, {
        key: "referrer",
        converter: v4.converters.USVString
    }, {
        key: "referrerPolicy",
        converter: v4.converters.DOMString,
        allowedValues: DW8
    }, {
        key: "mode",
        converter: v4.converters.DOMString,
        allowedValues: EW8
    }, {
        key: "credentials",
        converter: v4.converters.DOMString,
        allowedValues: zW8
    }, {
        key: "cache",
        converter: v4.converters.DOMString,
        allowedValues: CW8
    }, {
        key: "redirect",
        converter: v4.converters.DOMString,
        allowedValues: FW8
    }, {
        key: "integrity",
        converter: v4.converters.DOMString
    }, {
        key: "keepalive",
        converter: v4.converters.boolean
    }, {
        key: "signal",
        converter: v4.nullableConverter((A) => v4.converters.AbortSignal(A, "RequestInit", "signal", {
            strict: !1
        }))
    }, {
        key: "window",
        converter: v4.converters.any
    }, {
        key: "duplex",
        converter: v4.converters.DOMString,
        allowedValues: $W8
    }, {
        key: "dispatcher",
        converter: v4.converters.any
    }]);
    EpQ.exports = {
        Request: fZ,
        makeRequest: boA,
        fromInnerRequest: FpQ,
        cloneRequest: DpQ
    }
});
