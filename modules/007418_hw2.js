var hw2 = U((fw2) => {
    Object.defineProperty(fw2, "__esModule", {
        value: !0
    });
    fw2.setup = BR5;
    var xw2 = LA("net"),
        yw2 = Z9A(),
        GY1 = E3(),
        QK0 = JD(),
        vw2 = mP(),
        tM5 = lw(),
        kw2 = L$(),
        eM5 = eZ(),
        AR5 = "ip_resolver";

    function bw2(A) {
        eM5.trace(GY1.LogVerbosity.DEBUG, AR5, A)
    }
    var BK0 = "ipv4",
        GK0 = "ipv6",
        QR5 = 443;
    class ZK0 {
        constructor(A, Q, B) {
            var G;
            this.listener = Q, this.endpoints = [], this.error = null, this.hasReturnedResult = !1, bw2("Resolver constructed for target " + (0, kw2.uriToString)(A));
            let Z = [];
            if (!(A.scheme === BK0 || A.scheme === GK0)) {
                this.error = {
                    code: GY1.Status.UNAVAILABLE,
                    details: `Unrecognized scheme ${A.scheme} in IP resolver`,
                    metadata: new QK0.Metadata
                };
                return
            }
            let Y = A.path.split(",");
            for (let J of Y) {
                let X = (0, kw2.splitHostPort)(J);
                if (X === null) {
                    this.error = {
                        code: GY1.Status.UNAVAILABLE,
                        details: `Failed to parse ${A.scheme} address ${J}`,
                        metadata: new QK0.Metadata
                    };
                    return
                }
                if (A.scheme === BK0 && !(0, xw2.isIPv4)(X.host) || A.scheme === GK0 && !(0, xw2.isIPv6)(X.host)) {
                    this.error = {
                        code: GY1.Status.UNAVAILABLE,
                        details: `Failed to parse ${A.scheme} address ${J}`,
                        metadata: new QK0.Metadata
                    };
                    return
                }
                Z.push({
                    host: X.host,
                    port: (G = X.port) !== null && G !== void 0 ? G : QR5
                })
            }
            this.endpoints = Z.map((J) => ({
                addresses: [J]
            })), bw2("Parsed " + A.scheme + " address list " + Z.map(tM5.subchannelAddressToString))
        }
        updateResolution() {
            if (!this.hasReturnedResult) this.hasReturnedResult = !0, process.nextTick(() => {
                if (this.error) this.listener((0, yw2.statusOrFromError)(this.error), {}, null, "");
                else this.listener((0, yw2.statusOrFromValue)(this.endpoints), {}, null, "")
            })
        }
        destroy() {
            this.hasReturnedResult = !1
        }
        static getDefaultAuthority(A) {
            return A.path.split(",")[0]
        }
    }

    function BR5() {
        (0, vw2.registerResolver)(BK0, ZK0), (0, vw2.registerResolver)(GK0, ZK0)
    }
});
