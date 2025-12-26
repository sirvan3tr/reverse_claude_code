var lL1 = U((s7Q) => {
    Object.defineProperty(s7Q, "__esModule", {
        value: !0
    });
    var Kh = G6(),
        kZ = CQ(),
        oq = zU(),
        ke = b5A(),
        Vh = aq(),
        bU4 = CpA(),
        Hh = i7Q(),
        fU4 = TCA(),
        hU4 = 2147483647;

    function EV(A) {
        return A / 1000
    }

    function cL1() {
        return Vh.WINDOW && Vh.WINDOW.addEventListener && Vh.WINDOW.performance
    }
    var n7Q = 0,
        BI = {},
        ax, xCA;

    function gU4() {
        let A = cL1();
        if (A && kZ.browserPerformanceTimeOrigin) {
            if (A.mark) Vh.WINDOW.performance.mark("sentry-tracing-init");
            let Q = lU4(),
                B = pU4(),
                G = cU4(),
                Z = iU4();
            return () => {
                Q(), B(), G(), Z()
            }
        }
        return () => {
            return
        }
    }

    function uU4() {
        ke.addPerformanceInstrumentationHandler("longtask", ({
            entries: A
        }) => {
            for (let Q of A) {
                let B = Kh.getActiveTransaction();
                if (!B) return;
                let G = EV(kZ.browserPerformanceTimeOrigin + Q.startTime),
                    Z = EV(Q.duration);
                B.startChild({
                    description: "Main UI thread blocked",
                    op: "ui.long-task",
                    origin: "auto.ui.browser.metrics",
                    startTimestamp: G,
                    endTimestamp: G + Z
                })
            }
        })
    }

    function mU4() {
        ke.addPerformanceInstrumentationHandler("event", ({
            entries: A
        }) => {
            for (let Q of A) {
                let B = Kh.getActiveTransaction();
                if (!B) return;
                if (Q.name === "click") {
                    let G = EV(kZ.browserPerformanceTimeOrigin + Q.startTime),
                        Z = EV(Q.duration),
                        Y = {
                            description: kZ.htmlTreeAsString(Q.target),
                            op: `ui.interaction.${Q.name}`,
                            origin: "auto.ui.browser.metrics",
                            startTimestamp: G,
                            endTimestamp: G + Z
                        },
                        J = kZ.getComponentName(Q.target);
                    if (J) Y.attributes = {
                        "ui.component_name": J
                    };
                    B.startChild(Y)
                }
            }
        })
    }

    function dU4(A, Q) {
        if (cL1() && kZ.browserPerformanceTimeOrigin) {
            let G = nU4(A, Q);
            return () => {
                G()
            }
        }
        return () => {
            return
        }
    }

    function pU4() {
        return ke.addClsInstrumentationHandler(({
            metric: A
        }) => {
            let Q = A.entries[A.entries.length - 1];
            if (!Q) return;
            oq.DEBUG_BUILD && kZ.logger.log("[Measurements] Adding CLS"), BI.cls = {
                value: A.value,
                unit: ""
            }, xCA = Q
        }, !0)
    }

    function cU4() {
        return ke.addLcpInstrumentationHandler(({
            metric: A
        }) => {
            let Q = A.entries[A.entries.length - 1];
            if (!Q) return;
            oq.DEBUG_BUILD && kZ.logger.log("[Measurements] Adding LCP"), BI.lcp = {
                value: A.value,
                unit: "millisecond"
            }, ax = Q
        }, !0)
    }

    function lU4() {
        return ke.addFidInstrumentationHandler(({
            metric: A
        }) => {
            let Q = A.entries[A.entries.length - 1];
            if (!Q) return;
            let B = EV(kZ.browserPerformanceTimeOrigin),
                G = EV(Q.startTime);
            oq.DEBUG_BUILD && kZ.logger.log("[Measurements] Adding FID"), BI.fid = {
                value: A.value,
                unit: "millisecond"
            }, BI["mark.fid"] = {
                value: B + G,
                unit: "second"
            }
        })
    }

    function iU4() {
        return ke.addTtfbInstrumentationHandler(({
            metric: A
        }) => {
            if (!A.entries[A.entries.length - 1]) return;
            oq.DEBUG_BUILD && kZ.logger.log("[Measurements] Adding TTFB"), BI.ttfb = {
                value: A.value,
                unit: "millisecond"
            }
        })
    }
    var a7Q = {
        click: "click",
        pointerdown: "click",
        pointerup: "click",
        mousedown: "click",
        mouseup: "click",
        touchstart: "click",
        touchend: "click",
        mouseover: "hover",
        mouseout: "hover",
        mouseenter: "hover",
        mouseleave: "hover",
        pointerover: "hover",
        pointerout: "hover",
        pointerenter: "hover",
        pointerleave: "hover",
        dragstart: "drag",
        dragend: "drag",
        drag: "drag",
        dragenter: "drag",
        dragleave: "drag",
        dragover: "drag",
        drop: "drag",
        keydown: "press",
        keyup: "press",
        keypress: "press",
        input: "press"
    };

    function nU4(A, Q) {
        return ke.addInpInstrumentationHandler(({
            metric: B
        }) => {
            if (B.value === void 0) return;
            let G = B.entries.find((N) => N.duration === B.value && a7Q[N.name] !== void 0),
                Z = Kh.getClient();
            if (!G || !Z) return;
            let Y = a7Q[G.name],
                J = Z.getOptions(),
                X = EV(kZ.browserPerformanceTimeOrigin + G.startTime),
                I = EV(B.value),
                W = G.interactionId !== void 0 ? A[G.interactionId] : void 0;
            if (W === void 0) return;
            let {
                routeName: K,
                parentContext: V,
                activeTransaction: H,
                user: D,
                replayId: F
            } = W, E = D !== void 0 ? D.email || D.id || D.ip_address : void 0, z = H !== void 0 ? H.getProfileId() : void 0, $ = new Kh.Span({
                startTimestamp: X,
                endTimestamp: X + I,
                op: `ui.interaction.${Y}`,
                name: kZ.htmlTreeAsString(G.target),
                attributes: {
                    release: J.release,
                    environment: J.environment,
                    transaction: K,
                    ...E !== void 0 && E !== "" ? {
                        user: E
                    } : {},
                    ...z !== void 0 ? {
                        profile_id: z
                    } : {},
                    ...F !== void 0 ? {
                        replay_id: F
                    } : {}
                },
                exclusiveTime: B.value,
                measurements: {
                    inp: {
                        value: B.value,
                        unit: "millisecond"
                    }
                }
            }), L = Aw4(V, J, Q);
            if (!L) return;
            if (Math.random() < L) {
                let N = $ ? Kh.createSpanEnvelope([$], Z.getDsn()) : void 0,
                    M = Z && Z.getTransport();
                if (M && N) M.send(N).then(null, (R) => {
                    oq.DEBUG_BUILD && kZ.logger.error("Error while sending interaction:", R)
                });
                return
            }
        })
    }

    function aU4(A) {
        let Q = cL1();
        if (!Q || !Vh.WINDOW.performance.getEntries || !kZ.browserPerformanceTimeOrigin) return;
        oq.DEBUG_BUILD && kZ.logger.log("[Tracing] Adding & adjusting spans using Performance API");
        let B = EV(kZ.browserPerformanceTimeOrigin),
            G = Q.getEntries(),
            {
                op: Z,
                start_timestamp: Y
            } = Kh.spanToJSON(A);
        if (G.slice(n7Q).forEach((J) => {
                let X = EV(J.startTime),
                    I = EV(J.duration);
                if (A.op === "navigation" && Y && B + X < Y) return;
                switch (J.entryType) {
                    case "navigation": {
                        oU4(A, J, B);
                        break
                    }
                    case "mark":
                    case "paint":
                    case "measure": {
                        o7Q(A, J, X, I, B);
                        let W = bU4.getVisibilityWatcher(),
                            K = J.startTime < W.firstHiddenTime;
                        if (J.name === "first-paint" && K) oq.DEBUG_BUILD && kZ.logger.log("[Measurements] Adding FP"), BI.fp = {
                            value: J.startTime,
                            unit: "millisecond"
                        };
                        if (J.name === "first-contentful-paint" && K) oq.DEBUG_BUILD && kZ.logger.log("[Measurements] Adding FCP"), BI.fcp = {
                            value: J.startTime,
                            unit: "millisecond"
                        };
                        break
                    }
                    case "resource": {
                        r7Q(A, J, J.name, X, I, B);
                        break
                    }
                }
            }), n7Q = Math.max(G.length - 1, 0), sU4(A), Z === "pageload") {
            eU4(BI), ["fcp", "fp", "lcp"].forEach((X) => {
                if (!BI[X] || !Y || B >= Y) return;
                let I = BI[X].value,
                    W = B + EV(I),
                    K = Math.abs((W - Y) * 1000),
                    V = K - I;
                oq.DEBUG_BUILD && kZ.logger.log(`[Measurements] Normalized ${X} from ${I} to ${K} (${V})`), BI[X].value = K
            });
            let J = BI["mark.fid"];
            if (J && BI.fid) Hh._startChild(A, {
                description: "first input delay",
                endTimestamp: J.value + EV(BI.fid.value),
                op: "ui.action",
                origin: "auto.ui.browser.metrics",
                startTimestamp: J.value
            }), delete BI["mark.fid"];
            if (!("fcp" in BI)) delete BI.cls;
            Object.keys(BI).forEach((X) => {
                Kh.setMeasurement(X, BI[X].value, BI[X].unit)
            }), tU4(A)
        }
        ax = void 0, xCA = void 0, BI = {}
    }

    function o7Q(A, Q, B, G, Z) {
        let Y = Z + B,
            J = Y + G;
        return Hh._startChild(A, {
            description: Q.name,
            endTimestamp: J,
            op: Q.entryType,
            origin: "auto.resource.browser.metrics",
            startTimestamp: Y
        }), Y
    }

    function oU4(A, Q, B) {
        ["unloadEvent", "redirect", "domContentLoadedEvent", "loadEvent", "connect"].forEach((G) => {
            wpA(A, Q, G, B)
        }), wpA(A, Q, "secureConnection", B, "TLS/SSL", "connectEnd"), wpA(A, Q, "fetch", B, "cache", "domainLookupStart"), wpA(A, Q, "domainLookup", B, "DNS"), rU4(A, Q, B)
    }

    function wpA(A, Q, B, G, Z, Y) {
        let J = Y ? Q[Y] : Q[`${B}End`],
            X = Q[`${B}Start`];
        if (!X || !J) return;
        Hh._startChild(A, {
            op: "browser",
            origin: "auto.browser.browser.metrics",
            description: Z || B,
            startTimestamp: G + EV(X),
            endTimestamp: G + EV(J)
        })
    }

    function rU4(A, Q, B) {
        if (Q.responseEnd) Hh._startChild(A, {
            op: "browser",
            origin: "auto.browser.browser.metrics",
            description: "request",
            startTimestamp: B + EV(Q.requestStart),
            endTimestamp: B + EV(Q.responseEnd)
        }), Hh._startChild(A, {
            op: "browser",
            origin: "auto.browser.browser.metrics",
            description: "response",
            startTimestamp: B + EV(Q.responseStart),
            endTimestamp: B + EV(Q.responseEnd)
        })
    }

    function r7Q(A, Q, B, G, Z, Y) {
        if (Q.initiatorType === "xmlhttprequest" || Q.initiatorType === "fetch") return;
        let J = kZ.parseUrl(B),
            X = {};
        if (pL1(X, Q, "transferSize", "http.response_transfer_size"), pL1(X, Q, "encodedBodySize", "http.response_content_length"), pL1(X, Q, "decodedBodySize", "http.decoded_response_content_length"), "renderBlockingStatus" in Q) X["resource.render_blocking_status"] = Q.renderBlockingStatus;
        if (J.protocol) X["url.scheme"] = J.protocol.split(":").pop();
        if (J.host) X["server.address"] = J.host;
        X["url.same_origin"] = B.includes(Vh.WINDOW.location.origin);
        let I = Y + G,
            W = I + Z;
        Hh._startChild(A, {
            description: B.replace(Vh.WINDOW.location.origin, ""),
            endTimestamp: W,
            op: Q.initiatorType ? `resource.${Q.initiatorType}` : "resource.other",
            origin: "auto.resource.browser.metrics",
            startTimestamp: I,
            data: X
        })
    }

    function sU4(A) {
        let Q = Vh.WINDOW.navigator;
        if (!Q) return;
        let B = Q.connection;
        if (B) {
            if (B.effectiveType) A.setTag("effectiveConnectionType", B.effectiveType);
            if (B.type) A.setTag("connectionType", B.type);
            if (Hh.isMeasurementValue(B.rtt)) BI["connection.rtt"] = {
                value: B.rtt,
                unit: "millisecond"
            }
        }
        if (Hh.isMeasurementValue(Q.deviceMemory)) A.setTag("deviceMemory", `${Q.deviceMemory} GB`);
        if (Hh.isMeasurementValue(Q.hardwareConcurrency)) A.setTag("hardwareConcurrency", String(Q.hardwareConcurrency))
    }

    function tU4(A) {
        if (ax) {
            if (oq.DEBUG_BUILD && kZ.logger.log("[Measurements] Adding LCP Data"), ax.element) A.setTag("lcp.element", kZ.htmlTreeAsString(ax.element));
            if (ax.id) A.setTag("lcp.id", ax.id);
            if (ax.url) A.setTag("lcp.url", ax.url.trim().slice(0, 200));
            A.setTag("lcp.size", ax.size)
        }
        if (xCA && xCA.sources) oq.DEBUG_BUILD && kZ.logger.log("[Measurements] Adding CLS Data"), xCA.sources.forEach((Q, B) => A.setTag(`cls.source.${B+1}`, kZ.htmlTreeAsString(Q.node)))
    }

    function pL1(A, Q, B, G) {
        let Z = Q[B];
        if (Z != null && Z < hU4) A[G] = Z
    }

    function eU4(A) {
        let Q = fU4.getNavigationEntry();
        if (!Q) return;
        let {
            responseStart: B,
            requestStart: G
        } = Q;
        if (G <= B) oq.DEBUG_BUILD && kZ.logger.log("[Measurements] Adding TTFB Request Time"), A["ttfb.requestTime"] = {
            value: B - G,
            unit: "millisecond"
        }
    }

    function Aw4(A, Q, B) {
        if (!Kh.hasTracingEnabled(Q)) return !1;
        let G;
        if (A !== void 0 && typeof Q.tracesSampler === "function") G = Q.tracesSampler({
            transactionContext: A,
            name: A.name,
            parentSampled: A.parentSampled,
            attributes: {
                ...A.data,
                ...A.attributes
            },
            location: Vh.WINDOW.location
        });
        else if (A !== void 0 && A.sampled !== void 0) G = A.sampled;
        else if (typeof Q.tracesSampleRate < "u") G = Q.tracesSampleRate;
        else G = 1;
        if (!Kh.isValidSampleRate(G)) return oq.DEBUG_BUILD && kZ.logger.warn("[Tracing] Discarding interaction span because of invalid sample rate."), !1;
        if (G === !0) return B;
        else if (G === !1) return 0;
        return G * B
    }
    s7Q._addMeasureSpans = o7Q;
    s7Q._addResourceSpans = r7Q;
    s7Q.addPerformanceEntries = aU4;
    s7Q.startTrackingINP = dU4;
    s7Q.startTrackingInteractions = mU4;
    s7Q.startTrackingLongTasks = uU4;
    s7Q.startTrackingWebVitals = gU4
});
