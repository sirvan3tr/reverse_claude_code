var uQQ = O(() => {
    vZ();
    OmA();
    MmA();
    UmA();
    wmA();
    cq();
    He();
    Hj();
    EQQ();
    kx();
    CQQ();
    qQQ();
    pw1();
    OQQ();
    RQQ();
    _mA();
    bQQ = l(XQQ(), 1), fQQ = l(FQQ(), 1), SQQ = {
        flush: yc.constants.Z_SYNC_FLUSH,
        finishFlush: yc.constants.Z_SYNC_FLUSH
    }, QB4 = {
        flush: yc.constants.BROTLI_OPERATION_FLUSH,
        finishFlush: yc.constants.BROTLI_OPERATION_FLUSH
    }, xQQ = o1.isFunction(yc.createBrotliDecompress), {
        http: BB4,
        https: GB4
    } = fQQ.default, ZB4 = /https:?/, yQQ = x7.protocols.map((A) => {
        return A + ":"
    });
    JB4 = typeof process < "u" && o1.kindOf(process) === "process", gQQ = JB4 && function(Q) {
        return XB4(async function(G, Z, Y) {
            let {
                data: J,
                lookup: X,
                family: I
            } = Q, {
                responseType: W,
                responseEncoding: K
            } = Q, V = Q.method.toUpperCase(), H, D = !1, F;
            if (X) {
                let QA = MQQ(X, (TA) => o1.isArray(TA) ? TA : [TA]);
                X = (TA, wA, zA) => {
                    QA(TA, wA, (SA, _A, YA) => {
                        if (SA) return zA(SA);
                        let RA = o1.isArray(_A) ? _A.map((EA) => kQQ(EA)) : [kQQ(_A, YA)];
                        wA.all ? zA(SA, RA) : zA(SA, RA[0].address, RA[0].family)
                    })
                }
            }
            let E = new AB4,
                z = () => {
                    if (Q.cancelToken) Q.cancelToken.unsubscribe($);
                    if (Q.signal) Q.signal.removeEventListener("abort", $);
                    E.removeAllListeners()
                };
            Y((QA, TA) => {
                if (H = !0, TA) D = !0, z()
            });

            function $(QA) {
                E.emit("abort", !QA || QA.type ? new lq(null, Q, F) : QA)
            }
            if (E.once("abort", Z), Q.cancelToken || Q.signal) {
                if (Q.cancelToken && Q.cancelToken.subscribe($), Q.signal) Q.signal.aborted ? $() : Q.signal.addEventListener("abort", $)
            }
            let L = De(Q.baseURL, Q.url, Q.allowAbsoluteUrls),
                N = new URL(L, x7.hasBrowserEnv ? x7.origin : void 0),
                M = N.protocol || yQQ[0];
            if (M === "data:") {
                let QA;
                if (V !== "GET") return bx(G, Z, {
                    status: 405,
                    statusText: "method not allowed",
                    headers: {},
                    config: Q
                });
                try {
                    QA = uw1(Q.url, W === "blob", {
                        Blob: Q.env && Q.env.Blob
                    })
                } catch (TA) {
                    throw Y2.from(TA, Y2.ERR_BAD_REQUEST, Q)
                }
                if (W === "text") {
                    if (QA = QA.toString(K), !K || K === "utf8") QA = o1.stripBOM(QA)
                } else if (W === "stream") QA = s3A.Readable.from(QA);
                return bx(G, Z, {
                    data: QA,
                    status: 200,
                    statusText: "OK",
                    headers: new HX,
                    config: Q
                })
            }
            if (yQQ.indexOf(M) === -1) return Z(new Y2("Unsupported protocol " + M, Y2.ERR_BAD_REQUEST, Q));
            let R = HX.from(Q.headers).normalize();
            R.set("User-Agent", "axios/" + ze, !1);
            let {
                onUploadProgress: j,
                onDownloadProgress: P
            } = Q, b = Q.maxRate, S = void 0, u = void 0;
            if (o1.isSpecCompliantForm(J)) {
                let QA = R.getContentType(/boundary=([-_\w\d]{10,70})/i);
                J = wQQ(J, (TA) => {
                    R.set(TA)
                }, {
                    tag: `axios-${ze}-boundary`,
                    boundary: QA && QA[1] || void 0
                })
            } else if (o1.isFormData(J) && o1.isFunction(J.getHeaders)) {
                if (R.set(J.getHeaders()), !R.hasContentLength()) try {
                    let QA = await eQ4.promisify(J.getLength).call(J);
                    Number.isFinite(QA) && QA >= 0 && R.setContentLength(QA)
                } catch (QA) {}
            } else if (o1.isBlob(J) || o1.isFile(J)) J.size && R.setContentType(J.type || "application/octet-stream"), R.setContentLength(J.size || 0), J = s3A.Readable.from(RmA(J));
            else if (J && !o1.isStream(J)) {
                if (Buffer.isBuffer(J));
                else if (o1.isArrayBuffer(J)) J = Buffer.from(new Uint8Array(J));
                else if (o1.isString(J)) J = Buffer.from(J, "utf-8");
                else return Z(new Y2("Data after transformation must be a string, an ArrayBuffer, a Buffer, or a Stream", Y2.ERR_BAD_REQUEST, Q));
                if (R.setContentLength(J.length, !1), Q.maxBodyLength > -1 && J.length > Q.maxBodyLength) return Z(new Y2("Request body larger than maxBodyLength limit", Y2.ERR_BAD_REQUEST, Q))
            }
            let g = o1.toFiniteNumber(R.getContentLength());
            if (o1.isArray(b)) S = b[0], u = b[1];
            else S = u = b;
            if (J && (j || S)) {
                if (!o1.isStream(J)) J = s3A.Readable.from(J, {
                    objectMode: !1
                });
                J = s3A.pipeline([J, new dw1({
                    maxRate: o1.toFiniteNumber(S)
                })], o1.noop), j && J.on("progress", vQQ(J, o3A(g, ef(r3A(j), !1, 3))))
            }
            let s = void 0;
            if (Q.auth) {
                let QA = Q.auth.username || "",
                    TA = Q.auth.password || "";
                s = QA + ":" + TA
            }
            if (!s && N.username) {
                let {
                    username: QA,
                    password: TA
                } = N;
                s = QA + ":" + TA
            }
            s && R.delete("authorization");
            let c;
            try {
                c = Ve(N.pathname + N.search, Q.params, Q.paramsSerializer).replace(/^\?/, "")
            } catch (QA) {
                let TA = Error(QA.message);
                return TA.config = Q, TA.url = Q.url, TA.exists = !0, Z(TA)
            }
            R.set("Accept-Encoding", "gzip, compress, deflate" + (xQQ ? ", br" : ""), !1);
            let v = {
                path: c,
                method: V,
                headers: R.toJSON(),
                agents: {
                    http: Q.httpAgent,
                    https: Q.httpsAgent
                },
                auth: s,
                protocol: M,
                family: I,
                beforeRedirect: YB4,
                beforeRedirects: {}
            };
            if (!o1.isUndefined(X) && (v.lookup = X), Q.socketPath) v.socketPath = Q.socketPath;
            else v.hostname = N.hostname.startsWith("[") ? N.hostname.slice(1, -1) : N.hostname, v.port = N.port, hQQ(v, Q.proxy, M + "//" + N.hostname + (N.port ? ":" + N.port : "") + v.path);
            let d, e = ZB4.test(v.protocol);
            if (v.agent = e ? Q.httpsAgent : Q.httpAgent, Q.transport) d = Q.transport;
            else if (Q.maxRedirects === 0) d = e ? tQ4 : sQ4;
            else {
                if (Q.maxRedirects) v.maxRedirects = Q.maxRedirects;
                if (Q.beforeRedirect) v.beforeRedirects.config = Q.beforeRedirect;
                d = e ? GB4 : BB4
            }
            if (Q.maxBodyLength > -1) v.maxBodyLength = Q.maxBodyLength;
            else v.maxBodyLength = 1 / 0;
            if (Q.insecureHTTPParser) v.insecureHTTPParser = Q.insecureHTTPParser;
            if (F = d.request(v, function(TA) {
                    if (F.destroyed) return;
                    let wA = [TA],
                        zA = +TA.headers["content-length"];
                    if (P || u) {
                        let EA = new dw1({
                            maxRate: o1.toFiniteNumber(u)
                        });
                        P && EA.on("progress", vQQ(EA, o3A(zA, ef(r3A(P), !0, 3)))), wA.push(EA)
                    }
                    let SA = TA,
                        _A = TA.req || F;
                    if (Q.decompress !== !1 && TA.headers["content-encoding"]) {
                        if (V === "HEAD" || TA.statusCode === 204) delete TA.headers["content-encoding"];
                        switch ((TA.headers["content-encoding"] || "").toLowerCase()) {
                            case "gzip":
                            case "x-gzip":
                            case "compress":
                            case "x-compress":
                                wA.push(yc.createUnzip(SQQ)), delete TA.headers["content-encoding"];
                                break;
                            case "deflate":
                                wA.push(new LQQ), wA.push(yc.createUnzip(SQQ)), delete TA.headers["content-encoding"];
                                break;
                            case "br":
                                if (xQQ) wA.push(yc.createBrotliDecompress(QB4)), delete TA.headers["content-encoding"]
                        }
                    }
                    SA = wA.length > 1 ? s3A.pipeline(wA, o1.noop) : wA[0];
                    let YA = s3A.finished(SA, () => {
                            YA(), z()
                        }),
                        RA = {
                            status: TA.statusCode,
                            statusText: TA.statusMessage,
                            headers: new HX(TA.headers),
                            config: Q,
                            request: _A
                        };
                    if (W === "stream") RA.data = SA, bx(G, Z, RA);
                    else {
                        let EA = [],
                            xA = 0;
                        SA.on("data", function(mA) {
                            if (EA.push(mA), xA += mA.length, Q.maxContentLength > -1 && xA > Q.maxContentLength) D = !0, SA.destroy(), Z(new Y2("maxContentLength size of " + Q.maxContentLength + " exceeded", Y2.ERR_BAD_RESPONSE, Q, _A))
                        }), SA.on("aborted", function() {
                            if (D) return;
                            let mA = new Y2("stream has been aborted", Y2.ERR_BAD_RESPONSE, Q, _A);
                            SA.destroy(mA), Z(mA)
                        }), SA.on("error", function(mA) {
                            if (F.destroyed) return;
                            Z(Y2.from(mA, null, Q, _A))
                        }), SA.on("end", function() {
                            try {
                                let mA = EA.length === 1 ? EA[0] : Buffer.concat(EA);
                                if (W !== "arraybuffer") {
                                    if (mA = mA.toString(K), !K || K === "utf8") mA = o1.stripBOM(mA)
                                }
                                RA.data = mA
                            } catch (mA) {
                                return Z(Y2.from(mA, null, Q, RA.request, RA))
                            }
                            bx(G, Z, RA)
                        })
                    }
                    E.once("abort", (EA) => {
                        if (!SA.destroyed) SA.emit("error", EA), SA.destroy()
                    })
                }), E.once("abort", (QA) => {
                    Z(QA), F.destroy(QA)
                }), F.on("error", function(TA) {
                    Z(Y2.from(TA, null, Q, F))
                }), F.on("socket", function(TA) {
                    TA.setKeepAlive(!0, 60000)
                }), Q.timeout) {
                let QA = parseInt(Q.timeout, 10);
                if (Number.isNaN(QA)) {
                    Z(new Y2("error trying to parse `config.timeout` to int", Y2.ERR_BAD_OPTION_VALUE, Q, F));
                    return
                }
                F.setTimeout(QA, function() {
                    if (H) return;
                    let wA = Q.timeout ? "timeout of " + Q.timeout + "ms exceeded" : "timeout exceeded",
                        zA = Q.transitional || i3A;
                    if (Q.timeoutErrorMessage) wA = Q.timeoutErrorMessage;
                    Z(new Y2(wA, zA.clarifyTimeoutError ? Y2.ETIMEDOUT : Y2.ECONNABORTED, Q, F)), $()
                })
            }
            if (o1.isStream(J)) {
                let QA = !1,
                    TA = !1;
                J.on("end", () => {
                    QA = !0
                }), J.once("error", (wA) => {
                    TA = !0, F.destroy(wA)
                }), J.on("close", () => {
                    if (!QA && !TA) $(new lq("Request stream has been aborted", Q, F))
                }), J.pipe(F)
            } else F.end(J)
        })
    }
});
