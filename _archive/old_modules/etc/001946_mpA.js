var mpA = U((VYQ) => {
    Object.defineProperty(VYQ, "__esModule", {
        value: !0
    });
    var RO4 = LA("http"),
        _O4 = LA("url"),
        XYQ = G6(),
        g5A = CQ(),
        IYQ = "Spotlight",
        jO4 = (A = {}) => {
            let Q = {
                sidecarUrl: A.sidecarUrl || "http://localhost:8969/stream"
            };
            return {
                name: IYQ,
                setupOnce() {},
                setup(B) {
                    if (typeof process === "object" && process.env) g5A.logger.warn("[Spotlight] It seems you're not in dev mode. Do you really want to have Spotlight enabled?");
                    PO4(B, Q)
                }
            }
        },
        WYQ = XYQ.defineIntegration(jO4),
        TO4 = XYQ.convertIntegrationFnToClass(IYQ, WYQ);

    function PO4(A, Q) {
        let B = SO4(Q.sidecarUrl);
        if (!B) return;
        let G = 0;
        if (typeof A.on !== "function") {
            g5A.logger.warn("[Spotlight] Cannot connect to spotlight due to missing method on SDK client (`client.on`)");
            return
        }
        A.on("beforeEnvelope", (Z) => {
            if (G > 3) {
                g5A.logger.warn("[Spotlight] Disabled Sentry -> Spotlight integration due to too many failed requests");
                return
            }
            let Y = g5A.serializeEnvelope(Z),
                X = KYQ()({
                    method: "POST",
                    path: B.pathname,
                    hostname: B.hostname,
                    port: B.port,
                    headers: {
                        "Content-Type": "application/x-sentry-envelope"
                    }
                }, (I) => {
                    I.on("data", () => {}), I.on("end", () => {}), I.setEncoding("utf8")
                });
            X.on("error", () => {
                G++, g5A.logger.warn("[Spotlight] Failed to send envelope to Spotlight Sidecar")
            }), X.write(Y), X.end()
        })
    }

    function SO4(A) {
        try {
            return new _O4.URL(`${A}`)
        } catch (Q) {
            g5A.logger.warn(`[Spotlight] Invalid sidecar URL: ${A}`);
            return
        }
    }

    function KYQ() {
        let {
            request: A
        } = RO4;
        if (xO4(A)) return A.__sentry_original__;
        return A
    }

    function xO4(A) {
        return "__sentry_original__" in A
    }
    VYQ.Spotlight = TO4;
    VYQ.getNativeHttpRequest = KYQ;
    VYQ.spotlightIntegration = WYQ
});
