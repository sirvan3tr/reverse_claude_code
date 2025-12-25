var XM1 = U((BWQ) => {
    Object.defineProperty(BWQ, "__esModule", {
        value: !0
    });
    BWQ.UrlConfiguration = void 0;
    var LcA = Q$A(),
        Py4 = {
            [LcA.Endpoint._initialize]: "i",
            [LcA.Endpoint._rgstr]: "e",
            [LcA.Endpoint._download_config_specs]: "d"
        };
    class QWQ {
        constructor(A, Q, B, G) {
            if (this.customUrl = null, this.fallbackUrls = null, this.endpoint = A, this.endpointDnsKey = Py4[A], Q) this.customUrl = Q;
            if (!Q && B) this.customUrl = B.endsWith("/") ? `${B}${A}` : `${B}/${A}`;
            if (G) this.fallbackUrls = G;
            let Z = LcA.NetworkDefault[A];
            this.defaultUrl = `${Z}/${A}`
        }
        getUrl() {
            var A;
            return (A = this.customUrl) !== null && A !== void 0 ? A : this.defaultUrl
        }
    }
    BWQ.UrlConfiguration = QWQ
});
